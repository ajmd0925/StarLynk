import fs from 'node:fs';
import {chromium} from '@playwright/test';
const root=process.env.PHASE3_ROOT||'/workspace/starlynk-quality-phase3';
const base=process.env.PHASE3_URL||'http://127.0.0.1:5188';
const report=JSON.parse(fs.readFileSync(root+'/results/export-usability.json'));
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH||'/opt/google/chrome/chrome',args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:1440,height:1100}}),mounts=[];
let errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
try{
 for(const mode of ['default','changed'])for(const props of ['defaults','explicit']){
  const ids=report.records.filter(r=>r.mode===mode).map(r=>r.id);
  await page.emulateMedia({reducedMotion:mode==='default'?'reduce':'no-preference'});
  for(let i=0;i<ids.length;i+=12){
   const batch=ids.slice(i,i+12);errors=[];
   await page.goto(`${base}/?ids=${batch.join(',')}&mode=${mode}&props=${props}`);
   try{await page.waitForFunction(n=>window.__mounted?.length===n,batch.length,{timeout:20000});}catch(e){errors.push(e.message);}
   await page.waitForTimeout(180);
   const data=await page.evaluate(()=>({mounted:window.__mounted,errors:window.__proofErrors,roots:Object.fromEntries([...document.querySelectorAll('section')].map(el=>{const root=el.querySelector('.stage>div');return [el.dataset.id,{text:root?.innerText,html:root?.outerHTML?.slice(0,600),width:root?.getBoundingClientRect().width,height:root?.getBoundingClientRect().height}]}))}));
   for(const id of batch){const dom=data.roots[id],record=report.records.find(r=>r.id===id&&r.mode===mode),e=[...errors,...data.errors];if(!data.mounted.includes(id))e.push('Not mounted');if(!dom||!dom.width||!dom.height)e.push('Missing/zero root');
    // Observable probes for the changed defaults; all props are also AST-checked.
    if(mode==='changed'){
     if(id.startsWith('btn-')&&!dom.text?.includes(record.knobValues.children))e.push('Wrong button text default');
     if(id.startsWith('bg-')&&record.knobValues.paused&&!dom.html?.includes('data-paused="true"'))e.push('Wrong paused default');
    }
    mounts.push({id,mode,props,stage:mode==='changed'?'dark':'light',reducedMotion:mode==='default',pass:e.length===0,errors:e,dom});
   }
   if(errors.length||data.errors.length)await page.screenshot({path:`${root}/screenshots/export-failure-${mode}-${props}-${i}.png`,fullPage:true});
   console.log(`${mode}/${props}: ${Math.min(i+12,ids.length)}/138`);
  }
 }
 for(const r of report.records){r.mounts=mounts.filter(m=>m.id===r.id&&m.mode===r.mode);r.pass=r.staticPass&&r.mounts.every(m=>m.pass);}
 report.mounts=mounts.length;report.mountPassed=mounts.filter(m=>m.pass).length;report.passed=report.records.filter(r=>r.pass).length;
 fs.writeFileSync(root+'/results/export-usability.json',JSON.stringify(report,null,2));
 console.log(JSON.stringify({mounts:report.mounts,passed:report.mountPassed,failed:mounts.filter(m=>!m.pass)}));
 if(mounts.some(m=>!m.pass))process.exitCode=1;
}finally{await browser.close();}
