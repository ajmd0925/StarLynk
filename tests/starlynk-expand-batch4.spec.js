import { expectExportContract } from './helpers/export-contract.js';
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
const items=JSON.parse(fs.readFileSync('src/data/catalog.json','utf8'));
const ids=['load','int'].flatMap(prefix=>Array.from({length:25},(_,i)=>`${prefix}-${i+21}`));
async function open(page,id){
  await page.goto('/component/'+id);
  await page.addStyleTag({content:'.detail-stage{height:250px!important}.detail-stage-inner{width:100%!important;height:100%!important}.stage-note,.stage-coordinate{display:none!important}'});
  const root=page.locator('.detail-stage .ui-'+id);await expect(root).toBeVisible();return root;
}
const shots='.playwright/starlynk-batch4/previews';

test('50 new previews: registration, narrow layout, palettes, source, replay and reduced motion',async({page})=>{
  test.setTimeout(240000);
  await page.setViewportSize({width:360,height:800});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  fs.mkdirSync(shots,{recursive:true});
  for(const id of ids){
    await page.emulateMedia({reducedMotion:'no-preference'});
    const records=items.filter(x=>x.id===id);expect(records).toHaveLength(1);const item=records[0];
    expect(item.category).toBe(id.startsWith('load')?'加载':'交互');
    expect(item.description).toContain('灵感来自交互类型：');
    const source=fs.readFileSync(`src/library/${id}.jsx`,'utf8');
    expect(source.startsWith('// MIT · Copyright (c) 2026 StarLynk · 本站原创')).toBeTruthy();
    const r=await open(page,id);
    await expect(page.locator('.detail-heading h1')).toHaveText(item.name+'。');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),id+' fits page').toBeTruthy();
    expect(await r.evaluate(el=>{const b=el.firstElementChild.getBoundingClientRect(),s=el.closest('.detail-stage').getBoundingClientRect();return b.left>=s.left-1&&b.right<=s.right+1&&b.top>=s.top-1&&b.bottom<=s.bottom+1;}),id+' fits stage').toBeTruthy();
    const loops=await r.evaluate(el=>el.getAnimations({subtree:true}).some(a=>a.effect.getComputedTiming().iterations===Infinity));
    expect(loops,id+' intentional motion policy').toBe(id.startsWith('load'));
    const paints=[];
    for(const name of ['黑','白']){
      await page.getByRole('group',{name:'配色方案'}).getByRole('button',{name,exact:true}).click();
      paints.push(await r.evaluate(el => Array.from({ length: 6 }, (_, i) => getComputedStyle(el).getPropertyValue(`--color-${i + 1}`).trim()).join('|')));
    }
    expect(new Set(paints).size,id+' preserves product colors in both page schemes').toBe(1);
    await page.getByRole('group',{name:'配色方案'}).getByRole('button',{name:'黑',exact:true}).click();
    await page.locator('.detail-stage').screenshot({path:`${shots}/${id}.png`});
    await page.getByRole('button',{name:'深色舞台',exact:true}).click();await expect(r).toHaveAttribute('data-dark','true');
    await page.locator('.detail-stage').screenshot({path:`${shots}/${id}-dark.png`});
    await page.getByRole('button',{name:'复制源码',exact:true}).click();expectExportContract(await page.evaluate(()=>navigator.clipboard.readText()),source,item);
    await page.emulateMedia({reducedMotion:'reduce'});
    expect(await r.evaluate(el=>el.getAnimations({subtree:true}).length),id+' reduced motion static').toBe(0);
    expect(await r.evaluate(el=>[el,...el.querySelectorAll('*')].every(n=>['','::before','::after'].every(p=>{const s=getComputedStyle(n,p||null);return s.animationName==='none'&&s.transitionDuration.split(',').every(d=>parseFloat(d)===0);}))),id+' no reduced transitions').toBeTruthy();
    const control=r.locator('button,input').first();
    if(id.startsWith('int')){
      await control.focus();await page.keyboard.press('Space');
      expect(await r.evaluate(el=>el.getAnimations({subtree:true}).length),id+' static after interaction').toBe(0);
      await page.locator('.detail-stage').screenshot({path:`${shots}/${id}-active.png`});
    }
    await r.evaluate(el=>el.dataset.oldMount='true');
    await page.getByRole('button',{name:'重新播放',exact:true}).click();await expect(r).not.toHaveAttribute('data-old-mount');
    expect(await r.evaluate(el=>el.getAnimations({subtree:true}).length),id+' static after replay').toBe(0);
  }
  expect(errors).toEqual([]);
});

test('discrete keyboard operations update real states and replay resets them',async({page})=>{
  for(const n of [21,22,23,25,26,33,35,36,39,40,45]){
    const r=await open(page,'int-'+n),b=r.getByRole('button').first();
    await b.focus();await page.keyboard.press('Space');await expect(b).toHaveAttribute('aria-pressed','true');await expect(b).toBeFocused();
    await page.keyboard.press('Enter');await expect(b).toHaveAttribute('aria-pressed','false');
    await b.click();await page.getByRole('button',{name:'重新播放',exact:true}).click();await expect(r.getByRole('button').first()).toHaveAttribute('aria-pressed','false');
  }
  for(const n of [24,32,37,42,44]){
    const r=await open(page,'int-'+n),b=r.getByRole('button').first();
    await b.focus();await page.keyboard.press('Enter');await expect(b).toHaveAttribute('aria-expanded','true');await expect(b).toBeFocused();
    if(n===42){await page.emulateMedia({reducedMotion:'reduce'});expect(await r.evaluate(el=>{const lid=el.querySelector('.box-lid').getBoundingClientRect(),note=el.querySelector('.box-paper').getBoundingClientRect();return note.top>lid.bottom-2;}),'open note clears lid').toBeTruthy();await page.emulateMedia({reducedMotion:'no-preference'});}
    await page.keyboard.press('Space');await expect(b).toHaveAttribute('aria-expanded','false');
  }
  for(const n of [31,43]){
    const r=await open(page,'int-'+n),b=r.getByRole('switch');await b.focus();await page.keyboard.press('Space');await expect(b).toHaveAttribute('aria-checked','true');await page.keyboard.press('Enter');await expect(b).toHaveAttribute('aria-checked','false');
  }
  let r=await open(page,'int-27'),c=r.getByRole('checkbox');await c.focus();await page.keyboard.press('Space');await expect(c).toBeChecked();await expect(r.getByRole('status')).toContainText('已完成');
  for(const n of [28,34]){r=await open(page,'int-'+n);const radios=r.getByRole('radio');await radios.first().focus();await page.keyboard.press('ArrowRight');await expect(radios.nth(1)).toBeChecked();await expect(radios.nth(1)).toBeFocused();await expect(r.getByRole('radio',{checked:true})).toHaveCount(1);}
  r=await open(page,'int-29');await r.getByRole('button',{name:'4 星',exact:true}).focus();await page.keyboard.press('Space');await expect(r.getByRole('status')).toContainText('4 星');await r.getByRole('button',{name:'清空'}).click();await expect(r.getByRole('status')).toHaveText('尚未评分');
  r=await open(page,'int-30');await r.getByRole('slider').focus();await page.keyboard.press('ArrowRight');await expect(r.getByRole('slider')).toHaveValue('46');await expect(r.locator('output')).toHaveText('46%');
  r=await open(page,'int-38');const plus=r.getByRole('button',{name:'增加目标'}),minus=r.getByRole('button',{name:'减少目标'});for(let i=0;i<6;i++)await plus.click();await expect(plus).toBeDisabled();await expect(r.locator('output')).toHaveText('9束');for(let i=0;i<8;i++)await minus.click();await expect(minus).toBeDisabled();
  r=await open(page,'int-41');await r.getByRole('button').focus();await page.keyboard.press('Enter');await expect(r.getByRole('status')).toContainText('1 次');await expect(r.locator('.ripple')).toHaveCount(0,{timeout:1500});
  r=await open(page,'int-44');await expect(r.getByRole('button',{name:'整理收藏'})).toBeHidden();await r.getByRole('button').first().click();await r.getByRole('button',{name:'整理收藏'}).click();await expect(r.getByRole('status')).toHaveText('整理收藏：演示已就绪');
});

test('pointer followers use smooth DOM frames, stop on exit/cancel/blur, and disable for reduced motion',async({page})=>{
  for(const n of [21,22,23,24,25]){
    const id='int-'+n,r=await open(page,id),b=r.locator('button').first();
    const source=fs.readFileSync(`src/library/${id}.jsx`,'utf8');
    const move=source.slice(source.indexOf('function move('),source.indexOf('function visibility('));
    expect(move).not.toMatch(/(?<![.\w])set[A-Z]\w*\(/);expect(source).toContain('requestAnimationFrame(tick)');expect(source).toContain('current.x += (x-current.x)*lerp');
    await b.hover({position:{x:20,y:20}});await expect(b).toHaveAttribute('data-tracking','true');
    await expect.poll(()=>b.evaluate(el=>el.style.getPropertyValue('--px'))).not.toBe('');
    await page.waitForTimeout(100);
    const start=await b.evaluate(el=>parseFloat(el.style.getPropertyValue('--px')));
    await b.hover({position:{x:90,y:60}});await page.waitForTimeout(200);
    expect(await b.evaluate(el=>parseFloat(el.style.getPropertyValue('--px')))).toBeGreaterThan(start);
    // Continuous pointer motion must never replace React's children.
    await b.evaluate(el=>el.firstElementChild.dataset.preserved='true');
    for(let i=0;i<10;i++)await b.dispatchEvent('pointermove',{pointerType:'mouse',clientX:120+i,clientY:200+i});
    await expect(b.locator('[data-preserved=true]')).toHaveCount(1);
    await page.mouse.move(1,1);await expect(b).not.toHaveAttribute('data-tracking');expect(await b.evaluate(el=>el.style.getPropertyValue('--px'))).toBe('');
    for(const event of ['pointercancel','blur']){
      await b.hover({position:{x:30,y:30}});await expect(b).toHaveAttribute('data-tracking','true');
      if(event==='blur')await page.evaluate(()=>window.dispatchEvent(new Event('blur')));else await b.dispatchEvent(event);
      await expect(b).not.toHaveAttribute('data-tracking');await page.waitForTimeout(40);expect(await b.evaluate(el=>el.style.getPropertyValue('--px'))).toBe('');
    }
    await b.hover({position:{x:50,y:50}});await page.emulateMedia({reducedMotion:'reduce'});await expect(b).not.toHaveAttribute('data-tracking');
    await b.hover({position:{x:70,y:50}});expect(await b.evaluate(el=>el.style.getPropertyValue('--px'))).toBe('');
    await page.emulateMedia({reducedMotion:'no-preference'});
    await b.hover({position:{x:50,y:50}});await page.getByRole('button',{name:'重新播放',exact:true}).click();await expect(b).not.toHaveAttribute('data-tracking');
  }
});

test('all interactions have working touch controls without pointer following',async({browser})=>{
  const context=await browser.newContext({hasTouch:true,isMobile:true,viewport:{width:360,height:800}}),page=await context.newPage();
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(let n=21;n<=45;n++){
    const r=await open(page,'int-'+n);let control=r.locator('button,input').first();
    if(n===27)control=r.locator('label');if(n===28||n===34)control=r.locator('label').nth(1);
    await control.tap();
    if(n<=25)await expect(r.locator('button').first()).not.toHaveAttribute('data-tracking');
    const pressed=await control.getAttribute('aria-pressed'),expanded=await control.getAttribute('aria-expanded'),checked=await control.getAttribute('aria-checked');
    if(pressed!==null)expect(pressed).toBe('true');if(expanded!==null)expect(expanded).toBe('true');if(checked!==null)expect(checked).toBe('true');
    if(n===27)await expect(r.getByRole('checkbox')).toBeChecked();
    if(n===28||n===34)await expect(r.getByRole('radio').nth(1)).toBeChecked();
  }
  expect(errors).toEqual([]);await context.close();
});

test('batch 4 card replay remounts all previews; pointer motion produces zero React commits',async({page})=>{
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.setViewportSize({width:1100,height:850});await page.goto('/');
  await expect(page.locator('.component-card')).toHaveCount(300);
  await page.evaluate(async ids=>{
    const transformed=await(await fetch('/src/components/catalog/ComponentCard.jsx')).text();
    const routerUrl=transformed.match(/from "([^"]*react-router-dom[^"]*)"/)[1];
    const query=new URL(routerUrl,location.href).search;
    const [{default:React},{default:ReactDOM},{MemoryRouter},{default:Card},{catalog},{ColorSchemeProvider}]=await Promise.all([
      import('/node_modules/.vite/deps/react.js'+query),import('/node_modules/.vite/deps/react-dom_client.js'+query),import(routerUrl),import('/src/components/catalog/ComponentCard.jsx'),import('/src/data/catalog.js'),
      import('/src/components/layout/ColorSchemeContext.jsx'),
    ]);
    const host=document.createElement('div');host.id='batch4-fixture';host.style.cssText='position:relative;z-index:100;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;padding:24px;background:#f4eef8';document.body.prepend(host);
    window.__batch4Commits={};window.__batch4Root=ReactDOM.createRoot(host);
    window.__batch4Root.render(React.createElement(ColorSchemeProvider,null,React.createElement(MemoryRouter,null,ids.map(id=>React.createElement(React.Profiler,{key:id,id,onRender:id=>{window.__batch4Commits[id]=(window.__batch4Commits[id]||0)+1;}},React.createElement(Card,{item:catalog.find(x=>x.id===id)}))))));
  },ids);
  const fixture=page.locator('#batch4-fixture');await expect(fixture.locator('.component-card')).toHaveCount(50);
  for(const id of ids){
    const card=fixture.locator(`[data-component="${id}"]`),r=card.locator('.ui-'+id);
    await card.scrollIntoViewIfNeeded();await r.evaluate(el=>el.dataset.oldMount='true');
    await card.getByRole('button',{name:'重放',exact:true}).click();await expect(r).not.toHaveAttribute('data-old-mount');
    expect(new URL(page.url()).pathname).toBe('/');
  }
  for(let n=21;n<=25;n++){
    const id='int-'+n,card=fixture.locator(`[data-component="${id}"]`),b=card.locator('.ui-'+id+' button').first();
    await card.scrollIntoViewIfNeeded();await page.mouse.move(1,1);
    const before=await page.evaluate(id=>window.__batch4Commits[id],id);
    await b.hover({position:{x:20,y:20}});await expect(b).toHaveAttribute('data-tracking','true');
    await b.hover({position:{x:80,y:70}});await page.waitForTimeout(120);
    expect(await page.evaluate(id=>window.__batch4Commits[id],id),id+' no continuous React renders').toBe(before);
    await b.evaluate(el=>window.__batch4DetachedField=el);
    await card.getByRole('button',{name:'重放',exact:true}).click();
    expect(await page.evaluate(()=>window.__batch4DetachedField.style.getPropertyValue('--px'))).toBe('');
    expect(await page.evaluate(()=>window.__batch4DetachedField.hasAttribute('data-tracking'))).toBe(false);
  }
  await page.evaluate(()=>{window.__batch4Root.unmount();document.getElementById('batch4-fixture').remove();});
  expect(errors).toEqual([]);
});
