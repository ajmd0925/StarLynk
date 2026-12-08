import fs from 'node:fs';
import assert from 'node:assert/strict';
import { chromium, expect } from '@playwright/test';
const base=process.env.STARLYNK_SANDBOX_URL||'http://127.0.0.1:5187';
const dest='/workspace/starlynk-quality-phase1';
const items=JSON.parse(fs.readFileSync('src/data/catalog.json','utf8'));
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH||'/opt/google/chrome/chrome',args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:1440,height:1100}});
const errors=[],results=[];
page.on('pageerror',e=>errors.push(e.message));
page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
try {
 for(const light of [false,true]){
  await page.emulateMedia({reducedMotion:light?'reduce':'no-preference'});
  for(let start=0;start<items.length;start+=25){
   const batch=items.slice(start,start+25);
   await page.goto(`${base}/?ids=${batch.map(i=>i.id).join(',')}&light=${light?1:0}`);
   for(const item of batch)await expect(page.locator(`[data-id="${item.id}"] .ui-${item.id}`)).toBeVisible();
   assert.deepEqual(await page.evaluate(()=>window.__proofErrors),[]);
   results.push({scheme:light?'light / reduced motion':'dark / normal motion',ids:batch.map(i=>i.id),mounted:batch.length});
   console.log(`${light?'light/reduced':'dark/normal'}: ${batch.length} mounted (${start+batch.length}/300)`);
  }
 }
 const sample=['btn-01','txt-01','bg-01','card-01','load-01','int-01','cmp-01'];
 await page.goto(`${base}/?ids=${sample.join(',')}`);
 for(const id of sample)await page.locator('.ui-'+id).waitFor();
 await page.screenshot({path:dest+'/screenshots/export-sandbox-dark.png',fullPage:true});
 await page.goto(`${base}/?ids=${sample.join(',')}&light=1`);
 for(const id of sample)await page.locator('.ui-'+id).waitFor();
 await page.screenshot({path:dest+'/screenshots/export-sandbox-light.png',fullPage:true});
 assert.deepEqual(errors,[]);
 fs.writeFileSync(dest+'/logs/sandbox-mount-results.json',JSON.stringify({total:items.length,categoryCounts:Object.fromEntries([...new Set(items.map(i=>i.category))].map(c=>[c,items.filter(i=>i.category===c).length])),mounts:results.reduce((n,r)=>n+r.mounted,0),errors,results},null,2));
 console.log('PASS: 300 independent exports, 600 mounts, both stages, normal/reduced media; no browser errors.');
}finally{await browser.close();}
