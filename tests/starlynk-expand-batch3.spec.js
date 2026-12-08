import { expectExportContract } from './helpers/export-contract.js';
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
const ids=Array.from({length:28},(_,i)=>`card-${i+21}`);
const items=JSON.parse(fs.readFileSync('src/data/catalog.json','utf8'));
const preview=page=>page.locator('.detail-stage [class^="ui-card-"]');
async function open(page,id){await page.goto('/component/'+id);await page.addStyleTag({content:'.detail-stage{height:250px!important}.detail-stage-inner{width:100%!important;height:100%!important}.stage-note,.stage-coordinate{display:none!important}'});const r=preview(page);await expect(r).toBeVisible();return r;}

test('28 new cards: registration, narrow layouts, two page schemes, source copy and reduced motion',async({page})=>{
 test.setTimeout(180000);
 await page.setViewportSize({width:360,height:800});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 fs.mkdirSync('.playwright/starlynk-batch3/previews',{recursive:true});
 for(const id of ids){
  const matches=items.filter(x=>x.id===id);expect(matches).toHaveLength(1);
  const item=matches[0];expect(item.category).toBe('卡片');expect(item.description).toContain('灵感来自交互类型：');
  const source=fs.readFileSync(`src/library/${id}.jsx`,'utf8');
  expect(source.startsWith('// MIT · Copyright (c) 2026 StarLynk · 本站原创')).toBeTruthy();expect(source).not.toMatch(/\binfinite\b/);
  const r=await open(page,id);await expect(page.locator('.detail-heading h1')).toHaveText(item.name+'。');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),id+' page fits').toBeTruthy();
  expect(await r.evaluate(el=>{const b=el.firstElementChild.getBoundingClientRect(),s=el.closest('.detail-stage').getBoundingClientRect();return b.left>=s.left-1&&b.right<=s.right+1&&b.top>=s.top-1&&b.bottom<=s.bottom+1;}),id+' fits 250px stage').toBeTruthy();
  expect(await r.evaluate(el=>el.getAnimations({subtree:true}).every(a=>a.effect.getComputedTiming().iterations!==Infinity)),id+' no loops').toBeTruthy();
  const paints=[];
  for(const name of ['黑','白']){
   await page.getByRole('group',{name:'配色方案'}).getByRole('button',{name,exact:true}).click();
   paints.push(await r.evaluate(el => Array.from({ length: 6 }, (_, i) => getComputedStyle(el).getPropertyValue(`--color-${i + 1}`).trim()).join('|')));
  }
  expect(new Set(paints).size,id+' preserves product colors in both schemes').toBe(1);
  await page.getByRole('group',{name:'配色方案'}).getByRole('button',{name:'黑',exact:true}).click();
  await page.locator('.detail-stage').screenshot({path:`.playwright/starlynk-batch3/previews/${id}.png`});
  await page.getByRole('button',{name:'深色舞台',exact:true}).click();await expect(r).toHaveAttribute('data-dark','true');
  await page.locator('.detail-stage').screenshot({path:`.playwright/starlynk-batch3/previews/${id}-dark.png`});
  await page.getByRole('button',{name:'复制源码',exact:true}).click();expectExportContract(await page.evaluate(()=>navigator.clipboard.readText()),source,item);
  const target=r.locator('button,input').first();await page.keyboard.press('Tab');await target.focus();await expect(target).toBeFocused();
  expect(await target.evaluate(el=>getComputedStyle(el).outlineStyle),id+' keyboard outline').not.toBe('none');
  await page.keyboard.press('Space');
  await page.emulateMedia({reducedMotion:'reduce'});
  expect(await r.evaluate(el=>el.getAnimations({subtree:true}).length),id+' reduced motion settles').toBe(0);
  await page.locator('.detail-stage').screenshot({path:`.playwright/starlynk-batch3/previews/${id}-active.png`});
  await page.getByRole('button',{name:'重新播放',exact:true}).click();await expect(r).toBeVisible();
  expect(await r.evaluate(el=>el.getAnimations({subtree:true}).length)).toBe(0);
  await page.emulateMedia({reducedMotion:'no-preference'});
 }
 expect(errors).toEqual([]);
});

test('all card states respond to keyboard, keep focus, and reset on replay',async({page})=>{
 const toggle=[21,22,23,25,34,35,36,46,47,48];
 for(const n of toggle){const r=await open(page,'card-'+n),b=r.getByRole('button').first();await b.focus();await page.keyboard.press('Space');await expect(b).toHaveAttribute('aria-pressed','true');await expect(b).toBeFocused();await page.keyboard.press('Enter');await expect(b).toHaveAttribute('aria-pressed','false');}
 for(const n of [28,29,40,43]){const r=await open(page,'card-'+n),b=r.getByRole('button').first();await b.focus();await page.keyboard.press('Enter');await expect(b).toHaveAttribute('aria-expanded','true');if(n===28){const title=await r.locator('strong').boundingBox(),excerpt=await r.locator('.excerpt').boundingBox();expect(title.y+title.height).toBeLessThan(excerpt.y);}await page.keyboard.press('Space');await expect(b).toHaveAttribute('aria-expanded','false');}
 for(const n of [27,31,32,33,37,38,39,41,45]){const r=await open(page,'card-'+n),buttons=r.getByRole('button');await buttons.last().focus();await page.keyboard.press('Space');await expect(buttons.last()).toHaveAttribute('aria-pressed','true');await expect(r.locator('[aria-pressed=true]')).toHaveCount(1);}
 for(const n of [24,26,44]){const r=await open(page,'card-'+n),status=r.getByRole('status'),before=await status.textContent();const b=r.getByRole('button');await b.focus();await page.keyboard.press('Enter');await expect(status).not.toHaveText(before);await page.keyboard.press('Space');await page.keyboard.press('Enter');await expect(status).toHaveText(before);}
 let r=await open(page,'card-30');for(let i=0;i<3;i++)await r.getByRole('button').click();await expect(r.getByRole('progressbar')).toHaveAttribute('aria-valuenow','4');await expect(r.getByRole('status')).toHaveText('已记录 4 / 4 段专注');await r.getByRole('button').click();await expect(r.getByRole('progressbar')).toHaveAttribute('aria-valuenow','0');
 r=await open(page,'card-42');for(const b of await r.getByRole('checkbox').all()){await b.focus();await page.keyboard.press('Space');await expect(b).toBeChecked();}await expect(r.getByRole('status')).toHaveText('已完成 3 / 3 件小事');await expect(r.locator('p')).toHaveText('今日小事，圆满收好。');
 await page.getByRole('button',{name:'重新播放',exact:true}).click();await expect(r.getByRole('checkbox').first()).not.toBeChecked();
});

test('pointer work stays local, resets on exit and cancel, and is disabled for reduced motion',async({page})=>{
 for(const n of [22,23,47]){
  const r=await open(page,'card-'+n),b=r.getByRole('button');
  await b.hover({position:{x:20,y:20}});await expect.poll(()=>b.evaluate(el=>el.style.getPropertyValue('--x'))).not.toBe('');
  await page.mouse.move(1,1);await expect.poll(()=>b.evaluate(el=>el.style.getPropertyValue('--x'))).toBe('');
  await b.hover({position:{x:30,y:30}});await b.dispatchEvent('pointercancel');await expect.poll(()=>b.evaluate(el=>el.style.getPropertyValue('--x'))).toBe('');
  await page.emulateMedia({reducedMotion:'reduce'});await b.hover({position:{x:50,y:50}});expect(await b.evaluate(el=>el.style.getPropertyValue('--x'))).toBe('');
  await page.emulateMedia({reducedMotion:'no-preference'});
 }
});

test('touch can operate every card without hover',async({browser})=>{
 const context=await browser.newContext({hasTouch:true,isMobile:true,viewport:{width:360,height:800}}),page=await context.newPage();
 for(const id of ids){const r=await open(page,id);const control=r.locator('button,input').first();await control.tap();if(await control.getAttribute('aria-expanded')!==null)await expect(control).toHaveAttribute('aria-expanded','true');if(await control.getAttribute('aria-pressed')!==null)await expect(control).toHaveAttribute('aria-pressed','true');}
 await context.close();
});

