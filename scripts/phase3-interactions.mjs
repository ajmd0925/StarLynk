import fs from 'node:fs';
import {chromium} from '@playwright/test';
const root=process.env.PHASE3_ROOT||'/workspace/starlynk-quality-phase3',base=process.env.PHASE3_URL||'http://127.0.0.1:5188';
const browser=await chromium.launch({executablePath:'/opt/google/chrome/chrome',args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:760,height:520}}),results=[];
async function open(id,restored,overrides={},reduced=false){await page.emulateMedia({reducedMotion:reduced?'reduce':'no-preference'});await page.goto(`${base}/?ids=${id}&mode=changed&restore=${+restored}&probe=1&overrides=${encodeURIComponent(JSON.stringify(overrides))}`);await page.waitForFunction(()=>window.__mounted?.length===1);await page.waitForTimeout(100);}
const stats=()=>page.locator('.stage').evaluate(el=>({text:el.innerText,events:window.__events,checked:[...el.querySelectorAll('[aria-checked]')].map(e=>e.getAttribute('aria-checked')),focused:document.activeElement?.textContent,focusCSS:document.activeElement?{outline:getComputedStyle(document.activeElement).outline,offset:getComputedStyle(document.activeElement).outlineOffset}:null,animations:el.getAnimations({subtree:true}).map(a=>a.playState)}));
try{for(const restored of [false,true]){
 for(const id of ['btn-01','btn-04'])for(const reduced of [false,true]){
  await open(id,restored,{disabled:false},reduced);const b=page.locator('.stage button');
  await b.hover();await page.waitForTimeout(450);const hover=await b.evaluate(el=>({transform:getComputedStyle(el).transform,before:getComputedStyle(el,'::before').transform}));
  await b.click();await b.focus();await page.keyboard.press('Tab');await page.keyboard.press('Shift+Tab');
  results.push({id,restored,reduced,scenario:'enabled hover/click/focus',hover,...await stats()});
 }
 await open('bg-06',restored,{paused:false});const running=await stats();await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(80);results.push({id:'bg-06',restored,scenario:'unpaused then live reduced motion',running,reduced:await stats()});
 for(const overrides of [{disabled:false},{disabled:false,checked:{$undefined:true},defaultChecked:false}]){
  await open('int-01',restored,overrides);const b=page.getByRole('switch'),before=await stats();await b.click();const after=await stats();if(!('checked' in overrides))await page.locator('.stage').screenshot({path:`${root}/screenshots/int-01-${restored?'restored':'official'}-after-click.png`});await page.keyboard.press('Space');results.push({id:'int-01',restored,scenario:'switch click/keyboard',overrides,before,after,keyboard:await stats()});
 }
 for(const overrides of [{},{value:{$undefined:true}},{value:'absent'},{options:[]}]){
  await open('cmp-03',restored,overrides);const before=await stats(),radios=page.getByRole('radio');let click=null,home=null,end=null,left=null;
  if(await radios.count()){await radios.first().click();click=await stats();if(!Object.keys(overrides).length)await page.locator('.stage').screenshot({path:`${root}/screenshots/cmp-03-${restored?'restored':'official'}-after-click.png`});await radios.first().press('End');end=await stats();await page.keyboard.press('Home');home=await stats();await page.keyboard.press('ArrowLeft');left=await stats();}
  results.push({id:'cmp-03',restored,scenario:'segmented default/uncontrolled/invalid/empty',overrides,before,click,end,home,left});
 }
 for(const reduced of [false,true]){
  await open('card-01',restored,{},reduced);const card=page.locator('.stage [tabindex="0"]');
  const transform=()=>card.evaluate(el=>getComputedStyle(el).transform);
  const before=await transform();const box=await card.boundingBox();await card.dispatchEvent('pointermove',{clientX:box.x+box.width*.9,clientY:box.y+box.height*.1,pointerType:'mouse'});await page.waitForTimeout(350);const moved=await transform();await card.dispatchEvent('pointercancel');await page.waitForTimeout(350);const reset=await transform();await card.focus();results.push({id:'card-01',restored,reduced,scenario:'tilt/cancel/focus',before,moved,reset,...await stats()});
 }
 console.log(`interaction probes ${restored?'restored':'official'} done`);
}
fs.writeFileSync(root+'/results/restore-interactions.json',JSON.stringify(results,null,2));
}finally{await browser.close();}
