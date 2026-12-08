import fs from 'node:fs';
import {chromium} from '@playwright/test';
const root=process.env.PHASE3_ROOT||'/workspace/starlynk-quality-phase3';
const ids=['btn-01','btn-04','txt-04','txt-05','bg-06','card-01','load-01','int-01','cmp-03'];
const records=JSON.parse(fs.readFileSync(root+'/results/export-usability.json')).records;
const browser=await chromium.launch({executablePath:'/opt/google/chrome/chrome',args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:1280,height:1100}}),results=[];
try{for(const id of ids){try{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('http://127.0.0.1:5173/component/'+id);
 await page.locator('.prop-console[aria-busy="false"]').waitFor();await page.locator('.detail-stage .ui-'+id).waitFor();
 const stage=page.getByRole('button',{name:'深色舞台',exact:true});if(await stage.count())await stage.click();
 const values=records.find(r=>r.id===id&&r.mode==='changed').knobValues;
 // Update arrays before their dependent select fields.
 const entries=Object.entries(values).sort((a,b)=>Array.isArray(b[1])-Array.isArray(a[1]));
 for(const [name,value] of entries){
  if(name==='dark')continue;
  const field=page.locator(`.prop-field[data-prop="${name}"]`);if(!await field.count())continue;
  const optional=field.locator('.prop-optional input[type="checkbox"]');if(await optional.count())await optional.check();
  const check=field.locator('input[type="checkbox"]');
  if(typeof value==='boolean'){await check.last().setChecked(value);continue;}
  const select=field.locator('select');if(await select.count()){await select.selectOption(value);continue;}
  await field.locator('input:not([type="checkbox"]):not([type="color"]),textarea').fill(Array.isArray(value)?JSON.stringify(value):String(value));
 }
 await page.waitForTimeout(200);
 await page.locator('.detail-stage').screenshot({path:`${root}/screenshots/${id}-site-preview-reduced.png`});
 await page.locator('.preview-panel').screenshot({path:`${root}/screenshots/${id}-site-panel.png`});
 results.push({id,pass:true});console.log('preview '+id);
}catch(e){results.push({id,pass:false,error:e.message});console.log(id,e.message);}}
fs.writeFileSync(root+'/results/site-preview.json',JSON.stringify(results,null,2));
}finally{await browser.close();}
