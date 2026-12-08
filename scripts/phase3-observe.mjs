import fs from 'node:fs';
import {parse} from '@babel/parser';
import {transform} from 'esbuild';
import {chromium} from '@playwright/test';
const root=process.env.PHASE3_ROOT||'/workspace/starlynk-quality-phase3',sandbox=root+'/export-sandbox-changed';
const base=process.env.PHASE3_URL||'http://127.0.0.1:5188';
const ids=['btn-01','btn-04','txt-04','txt-05','bg-06','card-01','load-01','int-01','cmp-03'];
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH||'/opt/google/chrome/chrome',args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:760,height:520}});let errors=[];
page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
const report=[];
try{for(const id of ids){
 const source=fs.readFileSync(`${root}/restored/${id}/Component.jsx`,'utf8');
 const row={id,compile:false,imports:[],errors:[],observations:[]};
 try{const ast=parse(source,{sourceType:'module',plugins:['jsx']});row.imports=ast.program.body.filter(n=>n.type==='ImportDeclaration').map(n=>n.source.value);await transform(source,{loader:'jsx',jsx:'automatic'});row.compile=true;}catch(e){row.errors.push(String(e));}
 if(!row.compile){report.push(row);continue;}
 fs.mkdirSync(sandbox+'/src/restored',{recursive:true});fs.writeFileSync(`${sandbox}/src/restored/${id}.jsx`,source);
 for(const restored of [false,true])for(const reduced of [false,true]){
  errors=[];await page.emulateMedia({reducedMotion:reduced?'reduce':'no-preference'});
  await page.goto(`${base}/?ids=${id}&mode=changed&restore=${restored?1:0}`);
  try{await page.waitForFunction(()=>window.__mounted?.length===1,null,{timeout:20000});await page.waitForTimeout(id==='txt-04'?1300:300);}catch(e){errors.push(e.message);}
  const data=await page.locator('.stage').evaluate(stage=>{
   const rect=el=>{const r=el.getBoundingClientRect();return {width:r.width,height:r.height,x:r.x,y:r.y}};
   const css=el=>{const s=getComputedStyle(el);return Object.fromEntries(['color','backgroundColor','fontSize','fontWeight','borderRadius','transform','transitionDuration','animationName','animationDuration','animationPlayState','outlineStyle','outlineWidth'].map(k=>[k,s[k]]))};
   return {text:stage.innerText,html:stage.innerHTML,root:rect(stage.firstElementChild),elements:[...stage.querySelectorAll('button,h2,h3,strong,svg,circle,[role],p')].map(el=>({tag:el.tagName,role:el.getAttribute('role'),label:el.getAttribute('aria-label'),checked:el.getAttribute('aria-checked'),type:el.getAttribute('type'),disabled:el.disabled,text:el.textContent,stroke:el.getAttribute('stroke'),rect:rect(el),css:css(el)})),animations:stage.getAnimations({subtree:true}).map(a=>({playState:a.playState,timing:a.effect.getTiming()})),proofErrors:window.__proofErrors};
  });
  const obs={restored,reduced,pass:errors.length===0&&data.proofErrors.length===0,errors:[...errors,...data.proofErrors],...data};
  row.observations.push(obs);
  await page.locator('.stage').screenshot({path:`${root}/screenshots/${id}-${restored?'restored':'official'}-${reduced?'reduced':'normal'}.png`});
  // Measure actual dynamic output, with authoritative changed defaults.
  if(id==='txt-05'){await page.waitForTimeout(2400);obs.afterCycle=await page.locator('.stage').evaluate(el=>({text:el.innerText,visible:[...el.querySelectorAll('b,[style*="opacity"]')].filter(b=>getComputedStyle(b).opacity==='1').map(b=>b.textContent)}));}
 }
 report.push(row);console.log(`${id}: compile=${row.compile}, mounts=${row.observations.filter(o=>o.pass).length}/4`);
 fs.writeFileSync(root+'/results/restore-observations.json',JSON.stringify(report,null,2));
}}finally{await browser.close();}
