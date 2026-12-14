import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import { getExportApi } from '../src/utils/prepareExportSource.js';
import { getPropConsoleModel } from '../src/utils/propConsole.js';
const artifacts=process.env.TEST_ARTIFACT_ROOT||'/workspace/starlynk-quality-phase2/screenshots';
const control=(page,name)=>page.locator(`.prop-field[data-prop="${name}"]`);
const input=(page,name)=>control(page,name).locator('input:not([type="checkbox"]):not([type="color"]),textarea,select');
async function open(page,id){await page.goto('/component/'+id);await expect(page.getByRole('region',{name:'实时参数',exact:true})).toHaveAttribute('aria-busy','false');await expect(page.locator('.detail-stage .ui-'+id)).toBeVisible();}
async function copy(page,type){await page.getByRole('button',{name:type==='source'?'复制源码':'复制提示词',exact:true}).click();return page.evaluate(()=>navigator.clipboard.readText());}
async function assertCurrentCopy(page,expected){
  const source=await copy(page,'source'),api=getExportApi(source);
  for(const [name,value]of Object.entries(expected)){
    const id=page.url().split('/component/')[1];
    const original=getExportApi(fs.readFileSync(`src/library/${id}.jsx`,'utf8')).props.find(p=>p.name===name);
    expect(api.props.find(p=>p.name===name).defaultValue).toBe(/^undefined/.test(original.defaultValue)?original.defaultValue:JSON.stringify(value));
    if(/^undefined/.test(original.defaultValue))expect(source).toContain(`${name}={${JSON.stringify(value)}}`);
  }
  expect(source).toContain('MIT License');expect(source).toContain('Copyright (c) 2026 StarLynk');
  await page.getByRole('button',{name:'组件源码 JSX',exact:true}).click();expect(await page.locator('.source-content').textContent()).toBe(source);
  const prompt=await copy(page,'prompt');expect(prompt.match(/【当前参数】/g)).toHaveLength(1);
  for(const [name,value]of Object.entries(expected))expect(prompt).toContain(`${name} = ${JSON.stringify(value)}`);
  for(const section of ['舞台','外观','文案/内容','动效/交互','禁止','验收'])expect(prompt).toContain(`【${section}】`);
  await page.getByRole('button',{name:'提示词',exact:true}).click();expect(await page.locator('.source-content').textContent()).toBe(prompt);
}

test('七类实时编辑、重置与当前参数复制',async({page})=>{
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.setViewportSize({width:1280,height:1100});await page.emulateMedia({reducedMotion:'reduce'});
  const samples=[
    {id:'btn-01',prop:'children',value:'现在出发',check:()=>expect(page.locator('.ui-btn-01 button')).toHaveText('现在出发')},
    {id:'txt-04',prop:'value',value:'427',check:()=>expect(page.locator('.ui-txt-04 strong')).toHaveText('427')},
    {id:'bg-06',prop:'paused',value:true,check:()=>expect(page.locator('.ui-bg-06')).toHaveAttribute('data-paused','true')},
    {id:'card-01',prop:'title',value:'星光档案',check:()=>expect(page.locator('.ui-card-01 h3')).toHaveText('星光档案')},
    {id:'load-01',prop:'color',value:'#16a085',check:()=>expect(page.locator('.ui-load-01 .outer')).toHaveAttribute('stroke','#16a085')},
    {id:'int-03',prop:'content',value:'当前参数即时同步',check:async()=>{await page.locator('.ui-int-03 button').focus();await expect(page.getByRole('tooltip')).toHaveText('当前参数即时同步');}},
    {id:'cmp-03',prop:'options',value:'["画面","参数","导出"]',check:()=>expect(page.locator('.ui-cmp-03 [role="radio"]')).toHaveText(['画面','参数','导出'])},
  ];
  for(const sample of samples){
    await open(page,sample.id);const raw=fs.readFileSync(`src/library/${sample.id}.jsx`,'utf8'),model=getPropConsoleModel(raw,sample.id);
    if(typeof sample.value==='boolean')await control(page,sample.prop).locator('input[type="checkbox"]').check();else await input(page,sample.prop).fill(sample.value);
    await sample.check();
    await assertCurrentCopy(page,{[sample.prop]:sample.prop==='value'?Number(sample.value):sample.prop==='options'?JSON.parse(sample.value):sample.value});
    await page.getByRole('button',{name:/^重置参数(与配色)?$/}).click();
    if(typeof sample.value==='boolean')await expect(control(page,sample.prop).locator('input')).not.toBeChecked();else await expect(input(page,sample.prop)).toHaveValue(sample.prop==='options'?JSON.stringify(model.defaults[sample.prop],null,2):String(model.defaults[sample.prop]));
    await page.getByRole('button',{name:'复制源码',exact:true}).click();const resetApi=getExportApi(await page.evaluate(()=>navigator.clipboard.readText()));expect(resetApi.props.find(p=>p.name===sample.prop).defaultValue).toBe(JSON.stringify(model.defaults[sample.prop]));
  }
  expect(errors).toEqual([]);
});

test('布尔禁用、初始状态、可选受控值、数组错误恢复与枚举',async({page})=>{
  await open(page,'btn-01');await control(page,'disabled').locator('input').check();await expect(page.locator('.ui-btn-01 button')).toBeDisabled();await page.getByRole('button',{name:'重新播放',exact:true}).click();await expect(page.locator('.ui-btn-01 button')).toBeDisabled();
  await open(page,'btn-14');await control(page,'defaultPressed').locator('input').check();await expect(page.locator('.ui-btn-14 button')).toHaveAttribute('aria-pressed','true');await expect(control(page,'defaultPressed').locator('input')).toBeFocused();
  await open(page,'int-01');await control(page,'defaultChecked').locator('input').check();await expect(page.locator('.ui-int-01 [role="switch"]')).toHaveAttribute('aria-checked','true');await page.getByRole('button',{name:'重置参数'}).click();await expect(page.locator('.ui-int-01 [role="switch"]')).toHaveAttribute('aria-checked','false');
  await open(page,'load-05');await expect(input(page,'value')).toBeDisabled();await control(page,'value').getByLabel('启用固定进度',{exact:false}).check();await input(page,'value').fill('42');await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow','42');await assertCurrentCopy(page,{value:42});await page.getByRole('button',{name:'重置参数'}).click();await expect(input(page,'value')).toBeDisabled();
  await open(page,'txt-05');const list=input(page,'words');await list.fill('["新词","组件"]');await expect(page.locator('.ui-txt-05 h2')).toHaveAttribute('aria-label','在这里，你可以复制 新词、组件');
  await list.fill('[{}]');await expect(control(page,'words').getByRole('alert')).toBeVisible();await expect(list).toBeFocused();await assertCurrentCopy(page,{words:['新词','组件']});await page.getByRole('button',{name:'重置参数'}).click();await expect(control(page,'words').getByRole('alert')).toHaveCount(0);
  await open(page,'cmp-03');await control(page,'value').getByLabel('启用固定选中项',{exact:false}).check();await input(page,'value').selectOption('源码');await expect(page.locator('.ui-cmp-03 [role="radio"]').last()).toHaveAttribute('aria-checked','true');await assertCurrentCopy(page,{value:'源码'});await input(page,'options').fill('["画面","参数"]');await expect(input(page,'value')).toBeDisabled();await expect(page.locator('.ui-cmp-03 [role="radio"]').first()).toHaveAttribute('aria-checked','true');
  await open(page,'load-01');await input(page,'size').fill('9999');await expect(input(page,'size')).toHaveAttribute('aria-invalid','true');await expect(page.locator('.ui-load-01 svg')).toHaveAttribute('width','48');await input(page,'size').fill('72');await expect(page.locator('.ui-load-01 svg')).toHaveAttribute('width','72');await input(page,'color').fill('invalid');await expect(control(page,'color').getByRole('alert')).toBeVisible();await expect(page.locator('.ui-load-01 .outer')).toHaveAttribute('stroke','#E86AFD');
});

test('舞台拥有 dark，方案保持产品色，键盘焦点与路由重置',async({page})=>{
  await open(page,'txt-04');await expect(control(page,'dark')).toHaveCount(0);await page.getByRole('button',{name:'浅色舞台',exact:true}).click();await expect(page.locator('.ui-txt-04 .count')).toHaveCSS('color','rgb(72, 37, 109)');await assertCurrentCopy(page,{dark:false});
  await page.getByRole('button',{name:'重置参数'}).click();await expect(page.getByRole('button',{name:'深色舞台'})).toHaveAttribute('aria-pressed','true');
  const colors=()=>page.locator('.detail-stage-inner').evaluate(el=>Array.from({length:6},(_,i)=>getComputedStyle(el).getPropertyValue(`--color-${i+1}`).trim()));const before=await colors();await input(page,'suffix').fill('次灵感');
  for(const scheme of ['白','黑']){await page.getByRole('group',{name:'配色方案'}).getByRole('button',{name:scheme,exact:true}).click();expect(await colors()).toEqual(before);await expect(input(page,'suffix')).toHaveValue('次灵感');}
  await input(page,'suffix').focus();await page.keyboard.press('Tab');expect(await page.evaluate(()=>{const css=getComputedStyle(document.activeElement);return css.outlineStyle!=='none'&&parseFloat(css.outlineWidth)>=2;})).toBeTruthy();
  const related=page.locator('.related-links a').first(),href=await related.getAttribute('href'),targetId=href.split('/component/')[1];
  expect(targetId).toMatch(/^[a-z]+-\d+$/);await related.click();await expect(page).toHaveURL(href);await expect(page.locator('.detail-stage .ui-'+targetId)).toBeVisible();
  await page.goBack();await expect(page).toHaveURL('/component/txt-04');await expect(input(page,'suffix')).toHaveValue('个组件');
  await open(page,'card-06');await expect(input(page,'title')).toHaveValue('灵感已就绪');await expect(page.getByRole('button',{name:'重置参数'})).toBeEnabled();
  await open(page,'load-06');await expect(input(page,'description')).toHaveValue('正在对接两端的灵感');
});

test('背景暂停与继续保留画面，全幅不受面板影响',async({page})=>{
  for(const id of ['bg-01','bg-06','bg-20']){
    await open(page,id);const root=page.locator('.ui-'+id);
    const firstAnimation=()=>root.evaluate(el=>el.getAnimations({subtree:true})[0]?.playState);
    await expect.poll(firstAnimation).toBe('running');await control(page,'paused').locator('input').check();await expect.poll(firstAnimation).toBe('paused');
    expect(await root.evaluate(el=>{const a=el.getBoundingClientRect(),b=el.closest('.detail-stage').getBoundingClientRect();return Math.abs(a.width-b.width)<1&&Math.abs(a.height-b.height)<1;})).toBeTruthy();
    await page.getByRole('button',{name:'深色舞台'}).click();await page.getByRole('button',{name:'重新播放'}).click();await expect.poll(firstAnimation).toBe('paused');await assertCurrentCopy(page,{paused:true});
    await control(page,'paused').locator('input').uncheck();await expect.poll(firstAnimation).toBe('running');
  }
});

test('七类黑白截图、颜色文本布尔演示与移动端无溢出',async({page})=>{
  test.setTimeout(120000);fs.mkdirSync(artifacts,{recursive:true});const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const scheme of ['黑','白']){
    await page.setViewportSize({width:1280,height:1100});await open(page,'btn-01');await page.getByRole('group',{name:'配色方案'}).getByRole('button',{name:scheme,exact:true}).click();
    for(const id of ['btn-01','txt-05','bg-06','card-01','load-01','int-01','cmp-03']){
      await open(page,id);if(id==='btn-01'){await input(page,'children').fill('带着灵感出发');await control(page,'disabled').locator('input').check();}if(id==='bg-06')await control(page,'paused').locator('input').check();if(id==='load-01'){await input(page,'color').fill('#16a085');await input(page,'size').fill('80');}
      await page.locator('.preview-panel').screenshot({style:'.topbar{visibility:hidden!important}',path:`${artifacts}/${id}-${scheme==='黑'?'black':'white'}.png`});
      for(const width of [390,360]){await page.setViewportSize({width,height:844});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),id+scheme+width).toBeTruthy();}
      if(scheme==='白'&&(id==='load-01'||id==='int-01')){await page.evaluate(()=>document.activeElement?.blur());await page.locator('.prop-console').screenshot({style:'.topbar{visibility:hidden!important}',path:`${artifacts}/${id}-mobile.png`});}await page.setViewportSize({width:1280,height:1100});
    }
  }
  expect(errors).toEqual([]);
});
