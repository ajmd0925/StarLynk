import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { parse } from '@babel/parser';
import { getExportApi, prepareExportSource, serializePropValue } from '../../src/utils/prepareExportSource.js';
import { getPropConsoleModel, parseDefaultLiteral, validateControlValue, createLiveExport } from '../../src/utils/propConsole.js';
const items = JSON.parse(fs.readFileSync('src/data/catalog.json', 'utf8'));
const read = id => fs.readFileSync(`src/library/${id}.jsx`, 'utf8');

test('literal inference never executes code and preserves escaped strings, primitive arrays and optional defaults', () => {
  assert.deepEqual(parseDefaultLiteral("['a,b','it\\'s',true,3,null]"), { supported:true, value:['a,b',"it's",true,3,null] });
  assert.deepEqual(parseDefaultLiteral('"中文\\n\\u4f60"').value, '中文\n你');
  for (const expression of ['window.alert(1)', '`hello ${run()}`', '[{title:"a"}]', '() => true', '[undefined]', 'Infinity']) assert.equal(parseDefaultLiteral(expression).supported, false, expression);
  const model = getPropConsoleModel(read('int-01'), 'int-01');
  assert.ok(!model.controls.some(c => c.name === 'onChange'));
  assert.equal(model.defaults.checked, undefined);
  assert.equal(model.controls.find(c => c.name === 'checked').type, 'boolean');
  assert.ok(!getPropConsoleModel(read('txt-04'), 'txt-04').controls.some(c => c.name === 'dark' || c.name === 'replay'));
});

test('all 300 APIs: current values rewrite defaults and usage without changing component bodies', () => {
  const counts = {};
  for (const item of items) {
    const source = read(item.id), model = getPropConsoleModel(source, item.id), values = {...model.defaults};
    counts[item.category] ??= { total:0, usable:0, uncovered:0 };
    counts[item.category].total++; counts[item.category][model.controls.length ? 'usable' : 'uncovered']++;
    for (const c of model.controls) {
      if (c.type === 'text' || c.type === 'textarea') values[c.name] = '测试 "引号" \\ 反斜线\n换行 */';
      if (c.type === 'boolean') values[c.name] = !values[c.name];
      if (c.type === 'color') values[c.name] = '#16a085';
      if (c.type === 'number') values[c.name] = c.initialValue;
    }
    const snapshot = createLiveExport({source,item,model,knobValues:values,dark:false});
    assert.equal(snapshot.generatedPrompt.match(/【当前参数】/g).length, 1, item.id);
    assert.ok(snapshot.exportedSource.includes('MIT License'));
    const ast = parse(snapshot.exportedSource, {sourceType:'module',plugins:['jsx']});
    const original = parse(source, {sourceType:'module',plugins:['jsx']});
    const fn = tree => tree.program.body.find(n => n.type === 'ExportDefaultDeclaration').declaration;
    assert.equal(snapshot.exportedSource.slice(fn(ast).body.start,fn(ast).body.end), source.slice(fn(original).body.start,fn(original).body.end), item.id);
    const api = getExportApi(snapshot.exportedSource);
    for (const [name,value] of Object.entries(snapshot.knobValues)) {
      const original=model.api.props.find(p=>p.name===name);
      assert.equal(api.props.find(p => p.name === name).defaultValue, /^undefined/.test(original.defaultValue)?original.defaultValue:serializePropValue(value), `${item.id} ${name}`);
    }
    for (const section of ['舞台','外观','文案/内容','动效/交互','禁止','验收']) assert.ok(snapshot.generatedPrompt.includes(`【${section}】`));
    assert.equal(snapshot.usageSnippet.split('\n').length, 2);
  }
  assert.deepEqual(Object.fromEntries(Object.entries(counts).map(([c,v])=>[c,v.usable])), {'按钮':50,'文字':48,'背景':20,'卡片':48,'加载':45,'交互':45,'组件':44});
});

test('invalid drafts preserve last valid values, optional controlled APIs and enum options are explicit', () => {
  const model = getPropConsoleModel(read('txt-05'), 'txt-05'), words = model.controls.find(c => c.name === 'words');
  for (const text of ['[', '{}', '[{}]', '[1]', '[null]']) assert.ok(validateControlValue(words,text).error);
  assert.deepEqual(validateControlValue(words,'["新词","源码"]'),{value:['新词','源码']});
  const size = getPropConsoleModel(read('load-01'), 'load-01').controls.find(c=>c.name==='size');
  for (const text of ['', 'Infinity', 'NaN', '999999', '-1']) assert.ok(validateControlValue(size,text).error);
  assert.equal(validateControlValue(size,'72').value,72);
  const value = getPropConsoleModel(read('cmp-03'), 'cmp-03').controls.find(c=>c.name==='value');
  assert.equal(value.type,'select');assert.equal(value.optional,true);assert.equal(value.optionsFrom,'options');
});

test('alias and nested expression signatures rewrite only requested defaults, callbacks remain untouched', () => {
  const raw = `export default function Demo({'aria-label': label='标题', items=[{a:'b,c'}], onChange=(v)=>v, text='a=b'} = {}) {return <div aria-label={label}>{text}</div>}`;
  const source = prepareExportSource(raw,{id:'demo',name:'示例',category:'组件'}, {knobValues:{'aria-label':'新名称',text:'*/\n"中文"',onChange:'never'}});
  parse(source,{sourceType:'module',plugins:['jsx']});
  const api = getExportApi(source);
  assert.equal(api.props.find(p=>p.name==='aria-label').defaultValue,'"新名称"');
  assert.equal(api.props.find(p=>p.name==='items').defaultValue,"[{a:'b,c'}]");
  assert.equal(api.props.find(p=>p.name==='onChange').defaultValue,'(v)=>v');
  assert.throws(()=>serializePropValue(()=>{}));assert.throws(()=>serializePropValue([Infinity]));
});

test('user text keeps literal replacement tokens and safe comment terminators in prompt and header usage', () => {
  const source=read('btn-01'),item=items.find(i=>i.id==='btn-01'),model=getPropConsoleModel(source,item.id);
  const text='中文 $& $` $\' */ <tag> \\ "引号"\n换行';
  const snapshot=createLiveExport({source,item,model,knobValues:{...model.defaults,children:text},dark:true});
  const expression=serializePropValue(text);
  assert.equal(JSON.parse(expression),text);
  assert.ok(snapshot.generatedPrompt.includes(`children=${expression}`));
  assert.ok(snapshot.generatedPrompt.includes(`children = ${expression}`));
  assert.ok(snapshot.exportedSource.includes(snapshot.usageSnippet.replace(/\n/g,'\n * ')));
  const ast=parse(snapshot.exportedSource,{sourceType:'module',plugins:['jsx']});
  const fn=ast.program.body.find(n=>n.type==='ExportDefaultDeclaration').declaration;
  assert.equal(fn.params[0].left.properties.find(p=>p.key.name==='children').value.right.value,text);
});

test('controlled inputs remain optional in exports, fixed state travels in explicit usage',()=>{
 for(const [id,name,value] of [['int-01','checked',true],['int-01','checked',false],['cmp-03','value','源码'],['int-30','value',76],['int-31','checked',true],['int-31','checked',false]]){
  const source=read(id),item=items.find(i=>i.id===id),model=getPropConsoleModel(source,id);
  const snapshot=createLiveExport({source,item,model,knobValues:{...model.defaults,[name]:value},dark:false});
  assert.equal(getExportApi(snapshot.exportedSource).props.find(p=>p.name===name).defaultValue,'undefined');
  assert.ok(snapshot.usageSnippet.includes(`${name}={${serializePropValue(value)}}`));
  assert.ok(snapshot.generatedPrompt.includes(`${name} = ${serializePropValue(value)}`));
  assert.ok(snapshot.generatedPrompt.includes('受控点击只回调请求，不改变显示状态'));
  assert.ok(snapshot.generatedPrompt.includes('签名')||snapshot.generatedPrompt.includes('默认值保持 undefined'));
 }
});

test('int-01 / cmp-03 enable, edit and disable keep snapshot, API, signature and usage consistent', () => {
 for (const [id, name, fixedValues, content] of [
  ['int-01', 'checked', [true, false], { defaultChecked: true, disabled: false, 'aria-label': '当前开关' }],
  ['cmp-03', 'value', ['提示词', '源码'], { defaultValue: '提示词', label: '当前类型' }],
 ]) {
  const source = read(id), item = items.find(i => i.id === id), model = getPropConsoleModel(source, id);
  const control = model.controls.find(c => c.name === name);
  assert.equal(control.optional, true);
  assert.ok(Object.hasOwn(model.defaults, name));
  assert.equal(model.defaults[name], undefined);
  let prompt = item.prompt;
  for (const value of [undefined, control.initialValue, ...fixedValues, undefined]) {
   const snapshot = createLiveExport({ source, item, model, knobValues: { ...content, [name]: value }, dark: false, prompt });
   prompt = snapshot.generatedPrompt;
   assert.equal(prompt.match(/【当前参数】/g).length, 1);
   const appendix = prompt.split('【当前参数】')[1], current = appendix.split('还原规则：')[0];
   const apiLine = prompt.split('\n').find(line => line.startsWith('导出 API：'));
   const api = getExportApi(snapshot.exportedSource);
   assert.equal(api.props.find(p => p.name === name).defaultValue, 'undefined');
   assert.ok(apiLine.includes(`${name}=undefined`));
   for (const [key, currentValue] of Object.entries(snapshot.knobValues)) {
    assert.ok(current.split('\n').includes(`${key} = ${serializePropValue(currentValue)}`), `${id} ${key}`);
   }
   assert.equal(snapshot.usageSnippet.includes(`${name}={`), value !== undefined);
   if (value !== undefined) assert.ok(snapshot.usageSnippet.includes(`${name}={${serializePropValue(value)}}`));
   for (const [key, contentValue] of Object.entries(content)) {
    assert.equal(api.props.find(p => p.name === key).defaultValue, serializePropValue(contentValue));
    assert.ok(apiLine.includes(`${key}=${serializePropValue(contentValue)}`));
    assert.ok(snapshot.usageSnippet.includes(`${key}={${serializePropValue(contentValue)}}`));
   }
   for (const text of [appendix, snapshot.exportedSource]) {
    for (const marker of ['签名保留：', '调用处固定：', '可写入签名默认的内容参数：', '不得写入签名默认值，也不得只写入内部状态初始值', '未固定：']) assert.ok(text.includes(marker), `${id} ${marker}`);
   }
   assert.ok(appendix.includes('不得只写入 useState 初始值'));
   assert.ok(appendix.includes(`当前调用：\n${snapshot.usageSnippet}`));
   assert.ok(snapshot.exportedSource.includes(snapshot.usageSnippet.replace(/\n/g, '\n * ')));
  }
 }
});

test('live API line uses the same rewrite policy as the export, including untouched callbacks', () => {
 const source = `export default function Demo({checked=undefined, text='旧文案', onChange=()=>true} = {}) {return <button>{text}</button>}`;
 const item = { id: 'demo', name: '示例', category: '组件', prompt: '导出 API：旧参数。' };
 const model = getPropConsoleModel(source, item.id);
 const snapshot = createLiveExport({ source, item, model, knobValues: { checked: false, text: '', onChange: '忽略回调覆盖' }, dark: false });
 const apiLine = snapshot.generatedPrompt.split('\n').find(line => line.startsWith('导出 API：'));
 for (const prop of getExportApi(snapshot.exportedSource).props) assert.ok(apiLine.includes(`${prop.name}=${prop.defaultValue}`));
 assert.ok(snapshot.usageSnippet.includes('checked={false} text={""}'));
 assert.ok(!snapshot.usageSnippet.includes('onChange='));
});

test('every live prompt and export states host sizing; edited catalog prose agrees with priority behavior',()=>{
 const expanded=Object.fromEntries(items.filter(i=>/^(card|int|cmp)-/.test(i.id)&&+i.id.split('-')[1]>=6&&+i.id.split('-')[1]<=20||/^load-/.test(i.id)&&+i.id.split('-')[1]>=6).map(i=>[i.id,true]));
 for(const item of items){
  const source=read(item.id),model=getPropConsoleModel(source,item.id);
  const snapshot=createLiveExport({source,item,model,knobValues:model.defaults,dark:false});
  for(const content of [snapshot.generatedPrompt,snapshot.exportedSource])assert.ok(content.includes('禁止 min-height:100vh/100svh/100dvh'),item.id);
  if(item.category!=='背景'){
   assert.ok(snapshot.generatedPrompt.includes('组件根背景透明或 inherit'),item.id);
   assert.ok(snapshot.exportedSource.includes('组件根背景透明或 inherit'),item.id);
   if(expanded[item.id])assert.ok(item.prompt.includes('组件根背景透明或 inherit'),item.id);
  }
 }
 const txt4=items.find(i=>i.id==='txt-04').prompt,txt5=items.find(i=>i.id==='txt-05').prompt;
 assert.ok(!/在800ms|减速到300|800ms计数/.test(txt4));
 assert.ok(!txt5.includes('减动态每6s直接切词'));
});

test('all categories share explicit host sizing and viewport bans in the appendix and export header', () => {
 for (const item of items) {
  const source = read(item.id), model = getPropConsoleModel(source, item.id);
  const snapshot = createLiveExport({ source, item, model, knobValues: model.defaults, dark: false });
  for (const text of [snapshot.generatedPrompt.split('【当前参数】')[1], snapshot.exportedSource.split(' */')[0]]) {
   for (const marker of ['宿主已有明确尺寸', 'width/height:100%', 'absolute inset:0', '禁止 min-height:100vh/100svh/100dvh', 'h-screen', 'min-h-screen', 'position:fixed 全视口根节点', '整页接入：']) assert.ok(text.includes(marker), `${item.id} ${marker}`);
   assert.ok(text.includes(item.category === '背景' ? '复制用法已包含明确高度的宿主' : '组件根背景透明或 inherit'), item.id);
  }
  if (item.category === '背景') assert.ok(snapshot.usageSnippet.includes("position: 'relative', height: 360"), item.id);
  else assert.ok(!snapshot.usageSnippet.includes('<div'), item.id);
 }
});

test('Phase 5: directed APIs are referenced and never left inside quoted JSX attributes',async()=>{
 const {default:traverseModule}=await import('@babel/traverse');
 const todo=items.filter(item=>Number(item.id.split('-')[1])>=(item.category==='背景'?7:6)).map(item=>item.id);
 for(const id of todo){
  const ast=parse(read(id),{sourceType:'module',plugins:['jsx']});
  traverseModule.default(ast,{
   FunctionDeclaration(path){if(path.parent.type!=='ExportDefaultDeclaration')return;for(const p of path.node.params[0].left.properties){const name=p.value.left.name;assert.ok(path.scope.getBinding(name)?.referenced,id+' '+name+' must drive implementation');}},
   JSXAttribute(path){if(path.node.value?.type==='StringLiteral')assert.ok(!/\{(title|label|heading|note)\}/.test(path.node.value.value),id+' must interpolate JSX content');},
  });
 }
});
