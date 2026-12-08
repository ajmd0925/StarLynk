// MIT · Copyright (c) 2026 StarLynk · 本站原创
import {test,expect} from '@playwright/test';
import fs from 'node:fs';
import {getExportApi} from '../src/utils/prepareExportSource.js';
import {getPropConsoleModel} from '../src/utils/propConsole.js';
const artifacts='/workspace/starlynk-quality-phase4/screenshots';
const field=(p,n)=>p.locator(`.prop-field[data-prop="${n}"]`);
const input=(p,n)=>field(p,n).locator('input:not([type=checkbox]):not([type=color]),textarea,select');
async function open(p,id){await p.goto('/component/'+id);await expect(p.locator('.prop-console')).toHaveAttribute('aria-busy','false');await expect(p.locator('.detail-stage .ui-'+id)).toBeVisible();}
async function copy(p,type){await p.getByRole('button',{name:type==='source'?'复制源码':'复制提示词',exact:true}).click();return p.evaluate(()=>navigator.clipboard.readText());}

test('85 新控制台组件：现有文案实时更新并同步复制、重置',async({page})=>{
 test.setTimeout(240000);await page.emulateMedia({reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const ids=['card','int','cmp'].flatMap(c=>Array.from({length:15},(_,i)=>`${c}-${String(i+6).padStart(2,'0')}`)).concat(Array.from({length:40},(_,i)=>`load-${String(i+6).padStart(2,'0')}`));
 for(const id of ids){
  await open(page,id);const raw=fs.readFileSync(`src/library/${id}.jsx`,'utf8'),model=getPropConsoleModel(raw,id);
  const c=model.controls.find(x=>['text','textarea'].includes(x.type));expect(c,id+' has real content').toBeTruthy();
  const text='星链新参数 · '+c.initialValue;await input(page,c.name).fill(text);
  const live=page.locator('.detail-stage .ui-'+id);
  // Content can be an accessible group name or an actual input placeholder.
  expect(await live.evaluate((el,text)=>el.textContent.includes(text)||[el,...el.querySelectorAll('*')].some(n=>n.getAttribute('aria-label')===text||n.getAttribute('placeholder')===text),text),id).toBeTruthy();
  const source=await copy(page,'source');expect(getExportApi(source).props.find(p=>p.name===c.name).defaultValue).toBe(JSON.stringify(text));
  const prompt=await copy(page,'prompt');expect(prompt).toContain(`${c.name} = ${JSON.stringify(text)}`);expect(prompt).toContain('组件根背景透明或 inherit');expect(prompt).toContain('禁止 min-height:100vh/100svh/100dvh');
  await expect(field(page,'dark')).toHaveCount(0);await expect(field(page,'className')).toHaveCount(0);
  await page.getByRole('button',{name:'重置参数',exact:true}).click();await expect(input(page,c.name)).toHaveValue(c.initialValue);
 }
 expect(errors).toEqual([]);
});

test('新增数组旋钮、加载暂停以及手机黑白舞台',async({page})=>{
 await page.setViewportSize({width:1280,height:1100});
 for(const [id,name,values]of [['card-10','names',['初晴','暮色']],['int-15','moods',['安静','启程']],['int-16','names',['柔光','点阵']],['cmp-06','rows',['一封新信','另一封信']],['cmp-13','options',['界面','排版']]]){
  await open(page,id);await input(page,name).fill(JSON.stringify(values));
  for(const value of values)await expect(page.locator('.detail-stage .ui-'+id)).toContainText(value);
  await page.locator('.preview-panel').screenshot({path:`${artifacts}/${id}-new-array-console.png`});
  await input(page,name).fill('[]');await expect(page.locator('.detail-stage .ui-'+id)).toBeVisible();
 }
 await open(page,'load-06');await field(page,'paused').locator('input').check();
 const states=()=>page.locator('.ui-load-06').evaluate(el=>el.getAnimations({subtree:true}).map(x=>x.playState));
 await expect.poll(async()=>{const all=await states();return all.length>0&&all.every(x=>x==='paused');}).toBe(true);
 for(const id of ['card-06','load-06','int-06','cmp-06']){
  await open(page,id);await input(page,'title').fill('当前控制台文案');
  for(const stage of ['深色舞台','浅色舞台']){
   await page.getByRole('button',{name:stage,exact:true}).click();await page.locator('.preview-panel').screenshot({path:`${artifacts}/${id}-${stage}-console.png`});
   await page.setViewportSize({width:360,height:844});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();await page.locator('.preview-panel').screenshot({path:`${artifacts}/${id}-${stage}-mobile.png`});await page.setViewportSize({width:1280,height:1100});
  }
 }
});

test('int-01 / cmp-03 受控固定、取消受控、重置和源码用法',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await open(page,'int-01');const sw=page.locator('.ui-int-01 [role=switch]');
 await sw.click();await expect(sw).toHaveAttribute('aria-checked','true');
 await field(page,'checked').locator('.prop-optional input').check();await field(page,'checked').locator('.prop-checkbox input').check();
 await field(page,'disabled').locator('input').check();await field(page,'disabled').locator('input').uncheck();await sw.click();await expect(sw).toHaveAttribute('aria-checked','true');await sw.focus();await page.keyboard.press('Space');await expect(sw).toHaveAttribute('aria-checked','true');
 let source=await copy(page,'source');expect(getExportApi(source).props.find(p=>p.name==='checked').defaultValue).toBe('undefined');expect(source).toContain('checked={true}');expect(await page.locator('.install-snippet').textContent()).toContain('checked={true}');
 await page.locator('.preview-panel').screenshot({path:artifacts+'/int-01-controlled-console.png'});
 await page.getByRole('button',{name:'重置参数',exact:true}).click();await expect(sw).toHaveAttribute('aria-checked','false');await expect(field(page,'checked').locator('.prop-optional input')).not.toBeChecked();await sw.click();await expect(sw).toHaveAttribute('aria-checked','true');
 await open(page,'cmp-03');const radios=page.locator('.ui-cmp-03 [role=radio]');await field(page,'value').locator('.prop-optional input').check();await input(page,'value').selectOption('源码');await radios.first().click();await expect(radios.last()).toHaveAttribute('aria-checked','true');await radios.last().focus();await page.keyboard.press('Home');await expect(radios.first()).toBeFocused();await expect(radios.last()).toHaveAttribute('aria-checked','true');
 source=await copy(page,'source');expect(getExportApi(source).props.find(p=>p.name==='value').defaultValue).toBe('undefined');expect(source).toContain('value={"源码"}');await page.locator('.preview-panel').screenshot({path:artifacts+'/cmp-03-controlled-console.png'});
 await field(page,'value').locator('.prop-optional input').uncheck();await radios.first().click();await expect(radios.first()).toHaveAttribute('aria-checked','true');await page.keyboard.press('End');await expect(radios.last()).toHaveAttribute('aria-checked','true');
 await input(page,'options').fill('["画面","参数"]');await field(page,'value').locator('.prop-optional input').check();await expect(input(page,'value')).toHaveValue('画面');await expect(radios.first()).toHaveAttribute('aria-checked','true');
 await page.getByRole('button',{name:'重置参数',exact:true}).click();await expect(radios).toHaveText(['预览','提示词','源码']);await expect(radios.first()).toHaveAttribute('aria-checked','true');
});

test('优先按钮正常与减动态反馈；新周期、颜色和倾角旋钮',async({page})=>{
 await page.setViewportSize({width:1280,height:1100});await open(page,'btn-04');const button=page.locator('.ui-btn-04 button');
 await button.hover();await expect.poll(()=>button.evaluate(el=>getComputedStyle(el,'::before').transform)).not.toBe('matrix(1, 0, 0, 1, 0, 0)');
 await page.locator('.detail-stage').screenshot({path:artifacts+'/btn-04-enabled-liquid.png'});
 await page.emulateMedia({reducedMotion:'reduce'});await expect(button).toHaveCSS('color','rgb(255, 255, 255)');await expect.poll(()=>button.evaluate(el=>getComputedStyle(el,'::before').display)).toBe('none');await page.locator('.detail-stage').screenshot({path:artifacts+'/btn-04-reduced-instant-fill.png'});
 await open(page,'load-01');await input(page,'innerColor').fill('#16a085');await input(page,'duration').fill('2400');await expect(page.locator('.ui-load-01 .inner')).toHaveAttribute('stroke','#16a085');await expect(page.locator('.ui-load-01')).toHaveAttribute('style',/--orbit-duration: 2400ms/);
 await page.emulateMedia({reducedMotion:'no-preference'});await expect(page.locator('.ui-load-01 .outer')).toHaveCSS('animation-duration','2.4s');await expect(page.locator('.ui-load-01 .inner')).toHaveCSS('animation-duration','3.6s');
 await open(page,'bg-06');await input(page,'speed').fill('2');await expect(page.locator('.ui-bg-06 .curtain.a')).toHaveCSS('animation-duration','2.25s');await expect(page.locator('.ui-bg-06 .curtain.b')).toHaveCSS('animation-duration','2.5s');
 await open(page,'card-01');await input(page,'maxTilt').fill('0');await page.locator('.glass').hover({position:{x:10,y:10}});await expect.poll(()=>page.locator('.glass').evaluate(el=>el.style.transform)).toContain('rotateX(0deg)');
});

test('COD-28：可选受控旋钮启用、设值、禁用后复制保持一致', async ({ page }) => {
 await page.emulateMedia({ reducedMotion: 'reduce' });
 const errors = [];
 page.on('pageerror', error => errors.push(error.message));
 for (const [id, name, values, contentName] of [
  ['int-01', 'checked', [false, true, false], 'aria-label'],
  ['cmp-03', 'value', ['预览', '源码'], 'label'],
 ]) {
  await open(page, id);
  await input(page, contentName).fill('当前内容参数');
  const optional = field(page, name).locator('.prop-optional input');
  await expect(optional).not.toBeChecked();
  await optional.check();
  for (const value of [...values, undefined]) {
   if (value === undefined) await optional.uncheck();
   else if (name === 'checked') await field(page, name).locator('.prop-checkbox input').setChecked(value);
   else await input(page, name).selectOption(value);
   const source = await copy(page, 'source'), prompt = await copy(page, 'prompt');
   const api = getExportApi(source), snippet = await page.locator('.install-snippet').textContent();
   expect(api.props.find(prop => prop.name === name).defaultValue).toBe('undefined');
   expect(api.props.find(prop => prop.name === contentName).defaultValue).toBe('"当前内容参数"');
   expect(prompt.match(/【当前参数】/g)).toHaveLength(1);
   const appendix = prompt.split('【当前参数】')[1];
   expect(appendix).toContain(`${name} = ${JSON.stringify(value) ?? 'undefined'}`);
   for (const marker of ['签名保留：', '调用处固定：', '可写入签名默认的内容参数：', '宿主已有明确尺寸']) expect(appendix).toContain(marker);
   expect(snippet.includes(` ${name}=`)).toBe(value !== undefined);
   if (value !== undefined) expect(snippet).toContain(`${name}={${JSON.stringify(value)}}`);
   expect(appendix).toContain(snippet);
   expect(source).toContain(snippet.replace(/\n/g, '\n * '));
  }
 }
 expect(errors).toEqual([]);
});
