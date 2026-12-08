// MIT · Copyright (c) 2026 StarLynk · 本站原创
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {chromium,expect} from '@playwright/test';
const root='/workspace/starlynk-quality-phase4',base='http://127.0.0.1:5194';
const catalog=JSON.parse(fs.readFileSync('src/data/catalog.json')),changed=JSON.parse(fs.readFileSync(root+'/export-sandbox/src/snapshots.json'));
const priority=['btn-01','btn-04','txt-04','txt-05','bg-06','card-01','load-01','int-01','cmp-03'];
const browser=await chromium.launch({executablePath:'/opt/google/chrome/chrome',args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:1280,height:1000}}),errors=[],mounts=[],interactions=[];
page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
async function open(ids,{isChanged=true,dark=true,bare=false}={}){
 await page.goto(`${base}/?ids=${ids.join(',')}&changed=${isChanged?1:0}&dark=${dark?1:0}&bare=${bare?1:0}`);
 try{await expect.poll(()=>page.evaluate(()=>new Set(window.__mounted).size)).toBe(ids.length);}catch(e){console.error(JSON.stringify({ids,errors:await page.evaluate(()=>window.__proofErrors),mounted:await page.evaluate(()=>window.__mounted)}));throw e;}
 for(const id of ids)await expect(page.locator('.ui-'+id)).toBeVisible();
 assert.deepEqual(await page.evaluate(()=>window.__proofErrors),[]);
}
async function props(next,remount=false){await page.evaluate(({next,remount})=>window.__setProps(next,remount),{next,remount});await page.waitForTimeout(40)}
try{
 for(const isChanged of [false,true])for(const dark of [false,true]){
  await page.emulateMedia({reducedMotion:dark?'no-preference':'reduce'});
  const ids=isChanged?Object.keys(changed):catalog.map(x=>x.id);
  for(let i=0;i<ids.length;i+=15){const batch=ids.slice(i,i+15);await open(batch,{isChanged,dark});mounts.push({changed:isChanged,dark,ids:batch,pass:true});}
  console.log((isChanged?'changed':'default')+' '+(dark?'dark/normal':'light/reduced')+': '+ids.length+' mounts');
 }
 await page.setViewportSize({width:600,height:520});
 for(const id of priority)for(const dark of [false,true]){
  await page.emulateMedia({reducedMotion:'reduce'});await open([id],{dark});
  const geometry=await page.locator('.ui-'+id).evaluate(el=>{const a=el.getBoundingClientRect(),b=el.closest('.stage').getBoundingClientRect(),css=getComputedStyle(el);return{root:{width:a.width,height:a.height},stage:{width:b.width,height:b.height},background:css.backgroundColor,position:css.position}});
  assert.ok(Math.abs(geometry.root.height-geometry.stage.height)<=2,id+' fills parent height');
  assert.ok(geometry.root.height<520,id+' never 100vh');
  if(id!=='bg-06')assert.equal(geometry.background,'rgba(0, 0, 0, 0)',id+' transparent host stage');
  interactions.push({id,scenario:'host geometry',dark,...geometry});
  await page.locator('[data-id]').screenshot({path:`${root}/screenshots/${id}-${dark?'dark':'light'}-export.png`});
 }
 await page.emulateMedia({reducedMotion:'no-preference'});
 await open(['int-01']);const sw=page.getByRole('switch');
 await props({disabled:false});await sw.click();await expect(sw).toHaveAttribute('aria-checked','true');assert.deepEqual(await page.evaluate(()=>window.__events),[false]);
 await sw.focus();await page.keyboard.press('Space');await expect(sw).toHaveAttribute('aria-checked','true');
 await page.locator('[data-id]').screenshot({path:root+'/screenshots/int-01-controlled-after-click.png'});
 await props({checked:false,disabled:false});await sw.click();await expect(sw).toHaveAttribute('aria-checked','false');
 await props({checked:true,disabled:true});const before=await page.evaluate(()=>window.__events.length);await sw.dispatchEvent('click');assert.equal(await page.evaluate(()=>window.__events.length),before);
 await props({checked:undefined,disabled:false,defaultChecked:true},true);await expect(sw).toHaveAttribute('aria-checked','true');await sw.click();await expect(sw).toHaveAttribute('aria-checked','false');await page.keyboard.press('Enter');await expect(sw).toHaveAttribute('aria-checked','true');
 interactions.push({id:'int-01',scenario:'controlled true/false, callback, keyboard, disabled, uncontrolled initial and toggle',pass:true,events:await page.evaluate(()=>window.__events)});
 await open(['int-01'],{bare:true});await props({disabled:false},true);await expect(sw).toHaveAttribute('aria-checked','true');await sw.click();await expect(sw).toHaveAttribute('aria-checked','false');
 interactions.push({id:'int-01',scenario:'changed file bare import leaves checked undefined; no fixed state without usage',pass:true});
 await open(['cmp-03']);const radios=page.getByRole('radio');await radios.first().click();await expect(radios.last()).toHaveAttribute('aria-checked','true');assert.deepEqual(await page.evaluate(()=>window.__events),[changed['cmp-03'].options[0]]);
 await page.locator('[data-id]').screenshot({path:root+'/screenshots/cmp-03-controlled-after-click.png'});
 await radios.last().focus();await page.keyboard.press('Home');await expect(radios.first()).toBeFocused();await expect(radios.last()).toHaveAttribute('aria-checked','true');await page.keyboard.press('End');await expect(radios.last()).toBeFocused();
 await props({value:changed['cmp-03'].options[0]});await expect(radios.first()).toHaveAttribute('aria-checked','true');
 await props({value:undefined,defaultValue:changed['cmp-03'].options[0]},true);await radios.last().click();await expect(radios.last()).toHaveAttribute('aria-checked','true');await page.keyboard.press('Home');await expect(radios.first()).toHaveAttribute('aria-checked','true');await page.keyboard.press('ArrowLeft');await expect(radios.last()).toHaveAttribute('aria-checked','true');
 await props({value:'absent'});await expect(radios.first()).toHaveAttribute('aria-checked','true');
 await props({options:[]});await expect(radios).toHaveCount(0);await expect(page.locator('.segmented>i')).toHaveCount(0);
 await props({options:['重复','重复'],value:'重复'});await expect(page.getByRole('radio',{checked:true})).toHaveCount(1);
 interactions.push({id:'cmp-03',scenario:'controlled usage, callback, parent update, Home/End, uncontrolled, arrows, invalid/empty/duplicate options',pass:true});
 await open(['cmp-03'],{bare:true});await props({options:['预览','源码']},true);await radios.last().click();await expect(radios.last()).toHaveAttribute('aria-checked','true');interactions.push({id:'cmp-03',scenario:'bare changed file remains uncontrolled and uses defaultValue',pass:true});
 await open(['txt-04']);await props({value:437,duration:937});await expect(page.locator('strong')).toHaveText('437');await page.emulateMedia({reducedMotion:'reduce'});await props({value:528});await expect(page.locator('strong')).toHaveText('528');interactions.push({id:'txt-04',scenario:'current target/duration and live reduced final state',pass:true});
 await page.emulateMedia({reducedMotion:'no-preference'});await open(['txt-05']);await props({paused:false,words:['甲','乙'],interval:400});await expect(page.locator('b.current')).toHaveText('乙');await page.emulateMedia({reducedMotion:'reduce'});await expect(page.locator('b.current')).toHaveText('甲');await page.waitForTimeout(850);await expect(page.locator('b.current')).toHaveText('甲');await props({words:[]});await expect(page.locator('b')).toHaveCount(0);interactions.push({id:'txt-05',scenario:'live interval, reduced holds first, empty words',pass:true});
 for(const id of ['bg-06','load-01','load-06','load-45']){
  await page.emulateMedia({reducedMotion:'no-preference'});await open([id]);await props({paused:true});
  const states=()=>page.locator('.ui-'+id).evaluate(el=>el.getAnimations({subtree:true}).map(a=>a.playState));
  assert.ok((await states()).length>0);assert.ok((await states()).every(s=>s==='paused'));
  await props({paused:false});assert.ok((await states()).every(s=>s==='running'));
  await page.emulateMedia({reducedMotion:'reduce'});await expect.poll(states).toEqual([]);
  interactions.push({id,scenario:'paused/resumed/live reduced motion',pass:true});
 }
 await page.emulateMedia({reducedMotion:'no-preference'});await open(['card-01']);const glass=page.locator('.glass');await glass.hover({position:{x:15,y:15}});await page.waitForTimeout(350);const tilted=await glass.evaluate(el=>el.style.transform);assert.ok(!tilted.includes('rotateX(0deg)'));await glass.dispatchEvent('pointercancel');assert.ok((await glass.getAttribute('style')).includes('rotateX(0deg)'));await glass.hover({position:{x:25,y:25}});await page.emulateMedia({reducedMotion:'reduce'});await expect.poll(()=>glass.evaluate(el=>el.style.transform)).toContain('rotateX(0deg)');interactions.push({id:'card-01',scenario:'tilt/cancel/live reduced reset',pass:true});
 // Residual rAF candidates: a live preference change must clear queued decoration.
 for(const id of ['btn-31','card-22','card-23','card-47']){
  await page.emulateMedia({reducedMotion:'no-preference'});await open([id],{isChanged:false});
  const button=page.locator('.ui-'+id+' button').first();await button.hover({position:{x:20,y:20}});await page.waitForTimeout(60);
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect.poll(()=>button.evaluate((el)=>el.style.getPropertyValue(el.closest('.ui-btn-31')?'--sl-angle':'--rx'))).toBe(id==='btn-31'?'45deg':'');
  interactions.push({id,scenario:'live reduced motion cancels queued frame and clears pointer variables',pass:true});
 }
 await page.emulateMedia({reducedMotion:'no-preference'});await open(['btn-17'],{isChanged:false});
 const hold=page.locator('.ui-btn-17 button');await hold.focus();await page.keyboard.down('Space');await page.waitForTimeout(250);await page.emulateMedia({reducedMotion:'reduce'});
 await expect.poll(()=>hold.evaluate(el=>el.style.getPropertyValue('--progress'))).toBe('0');
 await expect(hold).toContainText('已经确认');await page.keyboard.up('Space');assert.deepEqual(await page.evaluate(()=>window.__events),['click']);
 interactions.push({id:'btn-17',scenario:'live reduced cancels visual rAF, independent hold timer confirms once',pass:true});
 await page.setViewportSize({width:360,height:700});await open(priority);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await page.screenshot({path:root+'/screenshots/priority-mobile-exports.png',fullPage:true});
 assert.deepEqual(errors,[]);
 fs.writeFileSync(root+'/logs/sandbox-runtime.json',JSON.stringify({mountCount:mounts.reduce((n,x)=>n+x.ids.length,0),mounts,interactions,errors},null,2));
 console.log('PASS mounts '+mounts.reduce((n,x)=>n+x.ids.length,0)+', '+interactions.length+' geometry/interaction records; no browser errors');
}finally{await browser.close()}
