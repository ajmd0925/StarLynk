import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { getNumberPresets, getEmptyDemo, createPreviewCallbacks, formatCallbackPayload } from '../../src/utils/propDemos.js';
import { createLiveExport, getPropConsoleModel, validateControlValue } from '../../src/utils/propConsole.js';
import { getExportApi } from '../../src/utils/prepareExportSource.js';
const catalog = JSON.parse(fs.readFileSync('src/data/catalog.json','utf8'));
const read = id => fs.readFileSync(`src/library/${id}.jsx`,'utf8');

test('all numeric quick actions satisfy existing validation, inferred presets stay finite', () => {
  let count=0;
  for (const item of catalog) for (const control of getPropConsoleModel(read(item.id),item.id).controls) {
    if (control.type !== 'number') continue;
    const presets = getNumberPresets(control); assert.equal(presets.length,4,item.id); count++;
    for (const preset of presets) {
      assert.equal(validateControlValue(control,String(preset.value)).error, undefined, `${item.id} ${control.name} ${preset.label}`);
      assert.ok(Number.isFinite(preset.value));
    }
    assert.equal(presets.at(-1).value,control.initialValue);
  }
  assert.ok(count>50);
  assert.deepEqual(getNumberPresets({type:'text'}),[]);
});

test('empty demos clear valid primitive values; enums only disable optional overrides', () => {
  for (const item of catalog) for (const control of getPropConsoleModel(read(item.id),item.id).controls) {
    const demo=getEmptyDemo(control); if(!demo)continue;
    if(demo.value===undefined) assert.ok(control.optional && control.type==='select');
    else assert.equal(validateControlValue(control,Array.isArray(demo.value)?JSON.stringify(demo.value):demo.value).error,undefined,item.id);
  }
  assert.equal(getEmptyDemo({type:'select',optional:false}),null);
  assert.equal(getEmptyDemo({type:'color'}),null);
});

test('extreme and empty values travel through the same source, usage and prompt snapshot', () => {
  for (const [id,name] of [['txt-04','value'],['load-01','size'],['btn-01','children'],['cmp-03','options']]) {
    const source=read(id), item=catalog.find(i=>i.id===id), model=getPropConsoleModel(source,id);
    const control=model.controls.find(c=>c.name===name);
    const value=control.type==='number'?getNumberPresets(control)[2].value:getEmptyDemo(control).value;
    const snapshot=createLiveExport({source,item,model,knobValues:{...model.defaults,[name]:value},dark:false});
    const serialized=JSON.stringify(value);
    assert.ok(snapshot.generatedPrompt.includes(`${name} = ${serialized}`));
    assert.ok(snapshot.usageSnippet.includes(`${name}={${serialized}}`));
    assert.equal(getExportApi(snapshot.exportedSource).props.find(p=>p.name===name).defaultValue,serialized);
  }
});

test('preview callbacks snapshot events and payloads while exports retain original callbacks', () => {
  const id='btn-01', source=read(id), model=getPropConsoleModel(source,id), events=[];
  const callbacks=createPreviewCallbacks(model,event=>events.push(event));
  assert.deepEqual(Object.keys(callbacks),['onClick']);
  callbacks.onClick({type:'click',target:{value:'测试',checked:false}});
  assert.deepEqual(events[0],{name:'onClick',payload:'[{"type":"click","value":"测试","checked":false}]'});
  const toggle=createPreviewCallbacks(getPropConsoleModel(read('int-01'),'int-01'),event=>events.push(event));
  toggle.onChange(true); assert.equal(events[1].payload,'[true]');
  const snapshot=createLiveExport({source,item:catalog.find(i=>i.id===id),model,knobValues:model.defaults,dark:false});
  assert.equal(getExportApi(snapshot.exportedSource).props.find(p=>p.name==='onClick').defaultValue,'undefined');
  assert.ok(!snapshot.usageSnippet.includes('onClick=')); assert.ok(!snapshot.generatedPrompt.includes('已触发'));
  assert.deepEqual(createPreviewCallbacks(null,()=>{}),{});
});

test('callback snapshots bound output, survive circular values and omit event internals', () => {
  const circular={value:1};circular.self=circular;
  assert.ok(formatCallbackPayload([circular]).includes('循环引用'));
  assert.ok(formatCallbackPayload(['x'.repeat(2000)]).length<300);
  assert.equal(formatCallbackPayload([]),'无参数');
  assert.ok(!formatCallbackPayload([{type:'click',target:{},nativeEvent:{secret:1}}]).includes('secret'));
  assert.equal(formatCallbackPayload([new Proxy({}, {ownKeys(){throw Error('blocked');}})]),'载荷无法序列化');
});
