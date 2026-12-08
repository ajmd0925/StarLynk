// MIT · Copyright (c) 2026 StarLynk · 本站原创
import {test,expect} from '@playwright/test';
import fs from 'node:fs';
import {getExportApi} from '../src/utils/prepareExportSource.js';
import {getPropConsoleModel} from '../src/utils/propConsole.js';
const artifacts='/workspace/starlynk-quality-phase5/screenshots';
const field=(p,n)=>p.locator(`.prop-field[data-prop="${n}"]`);
const input=(p,n)=>field(p,n).locator('input:not([type=checkbox]):not([type=color]),textarea,select');
async function open(p,id){await p.goto('/component/'+id);await expect(p.locator('.prop-console')).toHaveAttribute('aria-busy','false');await expect(p.locator('.detail-stage .ui-'+id)).toBeVisible();}
async function copy(p,type){await p.getByRole('button',{name:type==='source'?'复制源码':'复制提示词',exact:true}).click();return p.evaluate(()=>navigator.clipboard.readText());}

test('Phase5 全部内容旋钮：实时更新、复制、重置',async({page})=>{
 test.setTimeout(480000);await page.emulateMedia({reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const ids=JSON.parse(fs.readFileSync('/workspace/starlynk-quality-phase5/todo-ids.json')).todo.filter(id=>!id.startsWith('bg-'));
 for(const id of ids){
  await open(page,id);const raw=fs.readFileSync(`src/library/${id}.jsx`,'utf8'),model=getPropConsoleModel(raw,id);
  const c=model.controls.find(x=>['text','textarea'].includes(x.type)&&!['activeTitle','activeLabel','successLabel','nightLabel'].includes(x.name));if(!c)continue;
  const text='星链新参数 · '+c.initialValue;await input(page,c.name).fill(text);
  const live=page.locator('.detail-stage .ui-'+id);
  // Content can be an accessible group name or an actual input placeholder.
  await expect.poll(()=>live.evaluate((el,text)=>el.textContent.includes(text)||[el,...el.querySelectorAll('*')].some(n=>n.getAttribute('aria-label')===text||n.getAttribute('placeholder')===text),text),{message:id}).toBeTruthy();
  const source=await copy(page,'source');expect(getExportApi(source).props.find(p=>p.name===c.name).defaultValue).toBe(JSON.stringify(text));
  const prompt=await copy(page,'prompt');expect(prompt).toContain(`${c.name} = ${JSON.stringify(text)}`);expect(prompt).toContain('组件根背景透明或 inherit');expect(prompt).toContain('禁止 min-height:100vh/100svh/100dvh');
  await expect(field(page,'dark')).toHaveCount(0);await expect(field(page,'className')).toHaveCount(0);
  await page.getByRole('button',{name:'重置参数',exact:true}).click();await expect(input(page,c.name)).toHaveValue(c.initialValue);
 }
 expect(errors).toEqual([]);
});

test('Phase5 可选受控开关、滑杆和速度控制台',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await open(page,'int-31');await field(page,'checked').locator('.prop-optional input').check();await field(page,'checked').locator('.prop-checkbox input').check();const sw=page.locator('.ui-int-31 [role=switch]');await sw.click();await expect(sw).toHaveAttribute('aria-checked','true');let source=await copy(page,'source');expect(getExportApi(source).props.find(x=>x.name==='checked').defaultValue).toBe('undefined');expect(source).toContain('checked={true}');await page.locator('.preview-panel').screenshot({path:artifacts+'/int-31-controlled-console.png'});
 await open(page,'int-30');await field(page,'value').locator('.prop-optional input').check();await input(page,'value').fill('76');const range=page.locator('.ui-int-30 input[type=range]');await range.focus();await page.keyboard.press('ArrowRight');await expect(range).toHaveValue('76');source=await copy(page,'source');expect(getExportApi(source).props.find(x=>x.name==='value').defaultValue).toBe('undefined');expect(source).toContain('value={76}');await page.locator('.preview-panel').screenshot({path:artifacts+'/int-30-controlled-console.png'});
 await page.emulateMedia({reducedMotion:'no-preference'});
 for(const id of ['bg-07','bg-20','load-06','load-45']){await open(page,id);const a=await page.locator('.ui-'+id).evaluate(el=>el.getAnimations({subtree:true}).map(x=>x.effect.getTiming().duration));await input(page,'speed').fill('2');await expect.poll(()=>page.locator('.ui-'+id).evaluate(el=>el.getAnimations({subtree:true}).map(x=>x.effect.getTiming().duration))).toEqual(a.map(x=>x/2));await page.locator('.preview-panel').screenshot({path:artifacts+'/'+id+'-speed-console.png'});}
});

test('Phase5 数组、完成态文案是真实控件',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await open(page,'txt-12');await input(page,'lines').fill('["第一行新的诗","第二行新的诗"]');await expect(page.locator('.ui-txt-12')).toContainText('第一行新的诗');expect(await copy(page,'prompt')).toContain('第一行新的诗');await input(page,'lines').fill('[]');await expect(page.locator('.ui-txt-12 .line')).toHaveCount(0);
 await open(page,'btn-17');await input(page,'successLabel').fill('已收好新的星光');const hold=page.locator('.ui-btn-17 button');await hold.focus();await page.keyboard.down('Space');await expect(hold).toContainText('已收好新的星光');await page.keyboard.up('Space');
 for(const id of ['btn-28','btn-30','btn-39','btn-43']){await open(page,id);await input(page,'activeLabel').fill('激活后的新文案');await page.locator('.ui-'+id+' button').click();await expect(page.locator('.ui-'+id)).toContainText('激活后的新文案')}
 for(const id of ['card-17','card-48','int-37']){await open(page,id);await input(page,'activeTitle').fill('切换后的新标题');await page.locator('.ui-'+id+' button').first().click();await expect(page.locator('.ui-'+id)).toContainText('切换后的新标题')}
 await open(page,'int-45');await input(page,'nightLabel').fill('晚间新的模式');await page.locator('.ui-int-45 button').click();await expect(page.locator('.ui-int-45')).toContainText('晚间新的模式');
});
