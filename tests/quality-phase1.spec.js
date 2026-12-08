import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import { expectExportContract } from './helpers/export-contract.js';
import { backgroundPalettes } from '../src/data/backgroundPalettes.js';
import { rewriteBackgroundSource } from '../src/utils/backgroundPaletteText.js';
const items=JSON.parse(fs.readFileSync('src/data/catalog.json','utf8'));
const batch=items.filter(i=>/^(btn|txt|bg|card|load|int|cmp)-0[1-5]$/.test(i.id));
const artifacts='/workspace/starlynk-quality-phase1/screenshots';

test('Phase 1: 35 polished previews across all categories, one-click complete file, two-line usage, focus and motion',async({page})=>{
 test.setTimeout(240000);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.setViewportSize({width:390,height:844});
 expect(batch).toHaveLength(35);
 for(const item of batch){
  await page.goto('/component/'+item.id);
  const root=page.locator('.detail-stage .ui-'+item.id);
  await expect(root).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),item.id+' page width').toBeTruthy();
  const guide=page.getByRole('region',{name:'接入项目'});
  await expect(guide.locator('li')).toHaveCount(3);
  await expect(guide.getByRole('heading')).toHaveText('复制就能用');
  const snippet=await guide.locator('pre').textContent();
  expect(snippet.split('\n')).toHaveLength(2);
  if(item.category==='背景')expect(snippet).toContain("position: 'relative', height: 360");
  await page.getByRole('button',{name:'复制源码',exact:true}).click();
  const raw=fs.readFileSync(`src/library/${item.id}.jsx`,'utf8');
  const palette=backgroundPalettes[(Number(item.id.split('-')[1])-1)%backgroundPalettes.length];
  expectExportContract(await page.evaluate(()=>navigator.clipboard.readText()),raw,item,item.category==='背景'?{paletteRewriter:s=>rewriteBackgroundSource(s,palette)}:undefined);
  await page.getByRole('button',{name:'组件源码 JSX',exact:true}).click();
  expect(await page.locator('.source-content').textContent()).toBe(await page.evaluate(()=>navigator.clipboard.readText()));
  const focusable=root.locator('button:not(:disabled),input:not(:disabled),[tabindex="0"]').first();
  if(await focusable.count()){
   await page.keyboard.press('Tab');await focusable.focus();await expect(focusable).toBeFocused();
   expect(await focusable.evaluate(el=>{for(let n=el;n&&!n.classList.contains('detail-stage');n=n.parentElement){const css=getComputedStyle(n);if(css.outlineStyle!=='none'&&parseFloat(css.outlineWidth)>0)return true;}return false;}),item.id+' visible keyboard focus').toBeTruthy();
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect.poll(()=>root.evaluate(el=>el.getAnimations({subtree:true}).filter(a=>a.playState==='running').length),{message:item.id+' reduced motion settles'}).toBe(0);
  if(item.category==='按钮'){
   const button=root.getByRole('button').first();await button.focus();await page.keyboard.down('Space');
   expect(await button.evaluate(el=>getComputedStyle(el).transform),item.id+' reduced active transform').toBe('none');
   await page.keyboard.up('Space');
  }
  await page.getByRole('button',{name:'浅色舞台',exact:true}).click();await expect(root).toBeVisible();
  await page.getByRole('button',{name:'深色舞台',exact:true}).click();await expect(root).toBeVisible();
  await page.emulateMedia({reducedMotion:'no-preference'});
 }
 expect(errors).toEqual([]);
});

test('Phase 1: live reduced-motion change stops JS rotation and progress; finite particles clear',async({page})=>{
 await page.clock.install();
 await page.goto('/component/txt-05');const words=page.locator('.ui-txt-05');
 await page.clock.fastForward(2300);await expect(words.locator('b.current')).toHaveText('源码');
 await page.emulateMedia({reducedMotion:'reduce'});await expect(words.locator('b.current')).toHaveText('提示词');
 await page.clock.fastForward(12000);await expect(words.locator('b.current')).toHaveText('提示词');
 await page.emulateMedia({reducedMotion:'no-preference'});await page.clock.fastForward(2300);await expect(words.locator('b.current')).toHaveText('源码');
 await page.goto('/component/load-05');await page.clock.fastForward(800);
 await page.emulateMedia({reducedMotion:'reduce'});await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow','65');
 await page.clock.fastForward(5000);await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow','65');
 await page.emulateMedia({reducedMotion:'no-preference'});await page.goto('/component/btn-05');await page.locator('.ui-btn-05 button').click();await expect(page.locator('.burst-wrap i')).toHaveCount(10);
 await page.emulateMedia({reducedMotion:'reduce'});await expect(page.locator('.burst-wrap i')).toHaveCount(0);
});

test('Phase 1: keyboard relationships, Home/End, close focus, tooltip dismissal and copy fallback',async({page})=>{
 await page.goto('/component/cmp-03');await page.getByRole('radio',{name:'预览',exact:true}).focus();await page.keyboard.press('End');await expect(page.getByRole('radio',{name:'源码',exact:true})).toBeChecked();await page.keyboard.press('Home');await expect(page.getByRole('radio',{name:'预览',exact:true})).toBeFocused();
 await page.goto('/component/cmp-02');await page.getByRole('button',{name:'关闭通知'}).click();await expect(page.getByRole('button',{name:'显示通知'})).toBeFocused();
 await page.goto('/component/int-05');const trigger=page.getByRole('button',{name:'如何复制源码'});const target=await trigger.getAttribute('aria-controls');const panel=page.locator('[id="'+target+'"]');await expect(panel).toHaveAttribute('role','region');await expect(panel).toHaveAttribute('aria-labelledby',await trigger.getAttribute('id'));
 await page.goto('/component/int-03');const tipButton=page.locator('.ui-int-03 button');await tipButton.focus();await expect(page.getByRole('tooltip')).toBeVisible();await page.keyboard.press('Escape');await expect(page.getByRole('tooltip')).toBeHidden();
 await page.addInitScript(()=>Object.defineProperty(navigator.clipboard,'writeText',{value:async()=>{throw new Error('denied')}}));
 await page.goto('/component/btn-01');await page.getByRole('button',{name:'复制源码',exact:true}).click();await expect(page.getByRole('alert')).toContainText('下方已展开正文');await expect(page.locator('.source-content')).toContainText('MIT License');
});

test('Phase 1: touch tooltip and card reveal remain readable',async({browser})=>{
 const context=await browser.newContext({hasTouch:true,isMobile:true,viewport:{width:390,height:844}}),page=await context.newPage();
 await page.goto('http://127.0.0.1:5173/component/int-03');await page.locator('.ui-int-03 button').tap();await expect(page.getByRole('tooltip')).toBeVisible();
 await page.goto('http://127.0.0.1:5173/component/card-03');await expect(page.locator('.reveal-layer')).toBeInViewport();expect(await page.locator('.reveal-layer').evaluate(el=>getComputedStyle(el).transform)).toBe('matrix(1, 0, 0, 1, 0, 0)');
 await context.close();
});

test('Phase 1: install screenshots in black, white and mobile; category previews',async({page})=>{
 fs.mkdirSync(artifacts,{recursive:true});await page.setViewportSize({width:1280,height:1100});
 await page.goto('/component/btn-01');await page.locator('.install-guide').screenshot({path:artifacts+'/install-after-black.png'});
 await page.getByRole('group',{name:'配色方案'}).getByRole('button',{name:'白',exact:true}).click();await page.locator('.install-guide').screenshot({path:artifacts+'/install-after-white.png'});
 await page.setViewportSize({width:390,height:844});await page.locator('.install-guide').screenshot({path:artifacts+'/install-after-mobile.png'});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await page.setViewportSize({width:1280,height:1100});await page.getByRole('group',{name:'配色方案'}).getByRole('button',{name:'黑',exact:true}).click();
 for(const id of ['btn-01','txt-01','bg-01','card-01','load-01','int-01','cmp-01']){await page.goto('/component/'+id);await page.locator('.ui-'+id).waitFor();await page.locator('.preview-panel').screenshot({path:artifacts+'/'+id+'-after.png'});}
});
