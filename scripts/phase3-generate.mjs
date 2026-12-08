import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {parse} from '@babel/parser';
import {transform} from 'esbuild';
import {getPropConsoleModel,createLiveExport,validateControlValue,parseDefaultLiteral} from '../src/utils/propConsole.js';
import {getExportApi,serializePropValue,MIT_LICENSE} from '../src/utils/prepareExportSource.js';
export const root=process.env.PHASE3_ROOT||'/workspace/starlynk-quality-phase3';
export const samples=['btn-01','btn-04','txt-04','txt-05','bg-06','card-01','load-01','int-01','cmp-03'];
const out=(file,data)=>{fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,data);};
const json=(file,data)=>out(file,JSON.stringify(data,(_,v)=>v===undefined?{$undefined:true}:v,2));
const coverage=JSON.parse(fs.readFileSync('/workspace/starlynk-quality-phase2/logs/coverage.json'));
const catalog=JSON.parse(fs.readFileSync('src/data/catalog.json'));
const items=catalog.filter(i=>coverage.components.some(c=>c.id===i.id&&c.usable));
assert.equal(items.length,138);
export function literal(n){
 if(n.type==='Identifier'&&n.name==='undefined')return undefined;
 if(['StringLiteral','NumericLiteral','BooleanLiteral'].includes(n.type))return n.value;
 if(n.type==='NullLiteral')return null;
 if(n.type==='ArrayExpression')return n.elements.map(literal);
 if(n.type==='UnaryExpression'&&n.operator==='-')return -literal(n.argument);
 throw Error('Nonliteral AST '+n.type);
}
const fn=ast=>ast.program.body.find(n=>n.type==='ExportDefaultDeclaration').declaration;
const ast=s=>parse(s,{sourceType:'module',plugins:['jsx']});
function mutate(model,id){
 const v={...model.defaults};
 for(const c of model.controls){
  const old=v[c.name]??c.initialValue;
  if(['text','textarea'].includes(c.type))v[c.name]=`${old} · 星链`;
  if(c.type==='color')v[c.name]='#16a085';
  if(c.type==='boolean')v[c.name]=!old;
  if(c.type==='number')v[c.name]=Math.min(c.max??Infinity,Math.max(c.min??-Infinity,old+(c.step??(Math.abs(old)>100?137:7))));
  if(c.type==='array')v[c.name]=old.map((x,i)=>typeof x==='string'?`${x}·新`:typeof x==='number'?x+1:!x);
 }
 for(const c of model.controls.filter(c=>c.type==='select'))v[c.name]=(c.optionsFrom?v[c.optionsFrom]:c.options)?.at(-1)??c.initialValue;
 if(id==='int-04'){v.min=0;v.max=120;v.step=2;v.value=74;v.defaultValue=74;}
 if(id==='cmp-04')v.current=2;
 for(const c of model.controls){const checked=validateControlValue(c,c.type==='array'?JSON.stringify(v[c.name]):v[c.name]);assert.ok(!checked.error,`${id} ${c.name}: ${checked.error}`);}
 assert.ok(model.controls.some(c=>!Object.is(v[c.name],model.defaults[c.name])));
 return v;
}
const sandbox=root+'/export-sandbox-changed';
const records=[],consistency=[],snapshots=[];
for(const item of items){
 const source=fs.readFileSync(`src/library/${item.id}.jsx`,'utf8'),model=getPropConsoleModel(source,item.id);
 const original=ast(source),body=source.slice(fn(original).body.start,fn(original).body.end);
 for(const mode of ['default','changed']){
  const dark=mode==='changed',values=dark?mutate(model,item.id):{...model.defaults};
  const snap=createLiveExport({source,item,model,knobValues:values,dark});
  const errors=[],gates={},checks={};
  const check=(name,test,target=checks)=>{try{test();target[name]=true;}catch(e){target[name]=false;errors.push(`${name}: ${e.message}`);}};
  let tree,api;
  check('parse',()=>{tree=ast(snap.exportedSource);api=getExportApi(snap.exportedSource);});
  check('MIT',()=>assert.ok(snap.exportedSource.includes(MIT_LICENSE.split('\n').map(l=>' * '+l).join('\n'))));
  check('deps',()=>{const imports=tree.program.body.filter(n=>n.type==='ImportDeclaration').map(n=>n.source.value);for(const dep of imports)assert.ok(!dep.startsWith('.')&&!dep.startsWith('/'));assert.deepEqual(snap.exportedSource.match(/依赖：([^。]+)。/)?.[1].split('、'),[...new Set(['react',...imports])]);});
  check('usage',()=>{assert.equal(snap.usageSnippet.split('\n').length,2);assert.ok(snap.exportedSource.includes(snap.usageSnippet.replace(/\n/g,'\n * ')));});
  check('fullBody',()=>assert.equal(snap.exportedSource.slice(fn(tree).body.start,fn(tree).body.end),body));
  check('defaults',()=>{const ps=fn(tree).params[0].left.properties;for(const [k,v] of Object.entries(snap.knobValues)){assert.deepEqual(literal(ps.find(p=>(p.key.name??p.key.value)===k).value.right),v,k);assert.deepEqual(parseDefaultLiteral(api.props.find(p=>p.name===k).defaultValue).value,v,k);}});
  try{await transform(snap.exportedSource,{loader:'jsx',jsx:'automatic'});checks.esbuild=true;}catch(e){checks.esbuild=false;errors.push(e.message);}
  check('currentValues',()=>{assert.equal(snap.generatedPrompt.match(/【当前参数】/g)?.length,1);const lines=snap.generatedPrompt.split('【当前参数】')[1].split('\n');for(const[k,v]of Object.entries(snap.knobValues))assert.ok(lines.includes(`${k} = ${serializePropValue(v)}`),k);},gates);
  check('sixSections',()=>{for(const s of ['舞台','外观','文案/内容','动效/交互','禁止','验收'])assert.equal(snap.generatedPrompt.split(`【${s}】`).length,2);},gates);
  check('APILine',()=>{const expected=model.api.props.map(p=>`${p.name}=${Object.hasOwn(snap.knobValues,p.name)?serializePropValue(snap.knobValues[p.name]):p.defaultValue}`).join('；');assert.equal(snap.generatedPrompt.match(/导出 API：([^\n]*)/)?.[1],expected+'。');},gates);
  gates.ASTDefaults=checks.defaults;
  const deltas=Object.entries(snap.knobValues).filter(([k,v])=>!Object.is(v,model.defaults[k])).map(([name,to])=>({name,from:name==='dark'?false:model.defaults[name],to}));
  records.push({id:item.id,category:item.category,mode,dark,knobDeltas:deltas,knobValues:snap.knobValues,checks,staticPass:Object.values(checks).every(Boolean),errors});
  consistency.push({id:item.id,mode,gates,pass:Object.values(gates).every(Boolean),score:Object.values(gates).every(Boolean)?100:0,errors:errors.filter(e=>/currentValues|sixSections|APILine|defaults/.test(e))});
  out(`${sandbox}/src/${mode}/${item.id}.jsx`,snap.exportedSource);
  out(`${root}/snapshots/${mode}/${item.id}.prompt.txt`,snap.generatedPrompt);
  snapshots.push({id:item.id,category:item.category,mode,dark,knobValues:snap.knobValues});
  if(mode==='changed'&&samples.includes(item.id))out(`${root}/restored/${item.id}/prompt.txt`,snap.generatedPrompt);
 }
}
json(root+'/results/export-usability.json',{license:'MIT · Copyright (c) 2026 StarLynk · 本站原创',components:items.length,snapshots:records.length,staticPassed:records.filter(r=>r.staticPass).length,records});
json(root+'/results/prompt-consistency.json',{rubric:'four binary gates; 100 iff all pass else 0',snapshots:consistency.length,passed:consistency.filter(r=>r.pass).length,records:consistency});
// Runtime JSON retains undefined through an explicit reviver in main.jsx.
json(sandbox+'/src/snapshots.json',snapshots);
const pkg=JSON.parse(fs.readFileSync('package.json'));
json(sandbox+'/package.json',{name:'starlynk-phase3-isolated',private:true,type:'module',scripts:{dev:'vite',build:'vite build'},dependencies:{react:pkg.dependencies.react,'react-dom':pkg.dependencies['react-dom']},devDependencies:Object.fromEntries(['vite','@vitejs/plugin-react','tailwindcss','postcss','autoprefixer'].map(k=>[k,pkg.devDependencies[k]]))});
out(sandbox+'/index.html','<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><title>StarLynk Phase3</title><div id="root"></div><script type="module" src="/src/main.jsx"></script></html>');
out(sandbox+'/vite.config.js',"import{defineConfig}from'vite';import react from'@vitejs/plugin-react';export default defineConfig({plugins:[react()]});");
out(sandbox+'/tailwind.config.js',"export default{content:['./index.html','./src/**/*.{js,jsx}'],theme:{extend:{}},plugins:[]};");
out(sandbox+'/postcss.config.js',"export default{plugins:{tailwindcss:{},autoprefixer:{}}};");
out(sandbox+'/src/style.css',`@tailwind base;@tailwind components;@tailwind utilities;body{margin:0;font-family:system-ui;background:#181818;color:#fff}.proof{display:grid;grid-template-columns:repeat(auto-fit,minmax(420px,1fr));gap:24px;padding:24px}h2{font-size:14px;margin:8px}.stage{position:relative;height:360px;overflow:hidden;background:#181818;color:#fff}.stage.light{background:#f7f7f7;color:#222}section{min-width:0}`);
out(sandbox+'/src/main.jsx',`import React,{Suspense,useEffect}from'react';import{createRoot}from'react-dom/client';import snapshots from './snapshots.json';import './style.css';
const modules=import.meta.glob(['./default/*.jsx','./changed/*.jsx','./restored/*.jsx']);const p=new URLSearchParams(location.search),mode=p.get('mode')||'changed',explicit=p.get('props')==='explicit',restore=p.get('restore')==='1',ids=p.get('ids')?.split(','),list=snapshots.filter(s=>s.mode===mode&&(!ids||ids.includes(s.id)));
window.__proofErrors=[];window.__mounted=[];window.__events=[];addEventListener('error',e=>window.__proofErrors.push(e.message));addEventListener('unhandledrejection',e=>window.__proofErrors.push(String(e.reason)));
class Boundary extends React.Component{state={error:null};static getDerivedStateFromError(error){return{error:String(error)}}componentDidCatch(e){window.__proofErrors.push(String(e))}render(){return this.state.error?<pre data-failed>{this.state.error}</pre>:this.props.children}}
function Mark({id}){useEffect(()=>{if(!window.__mounted.includes(id))window.__mounted.push(id)},[]);return null}
function App(){return <main className="proof">{list.map(s=>{const key='./'+(restore?'restored':mode)+'/'+s.id+'.jsx',C=React.lazy(modules[key]),props={...(explicit?Object.fromEntries(Object.entries(s.knobValues).map(([k,v])=>[k,v?.$undefined?undefined:v])):{}),...Object.fromEntries(Object.entries(JSON.parse(p.get('overrides')||'{}')).map(([k,v])=>[k,v?.$undefined?undefined:v])),...(p.has('probe')?{onClick:()=>window.__events.push({event:'click'}),onChange:value=>window.__events.push({event:'change',value})}:{})};return <section key={s.id} data-id={s.id}><h2>{s.id} · {restore?'restored':mode} · {explicit?'explicit':'defaults'}</h2><div className={'stage'+(!s.dark?' light':'')}><Boundary><Suspense fallback={<p data-pending>Loading</p>}><C {...props}/><Mark id={s.id}/></Suspense></Boundary></div></section>})}</main>};createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);`);
console.log(JSON.stringify({items:items.length,staticPassed:records.filter(r=>r.staticPass).length,B1Passed:consistency.filter(r=>r.pass).length,failures:records.filter(r=>r.errors.length)}));
if(records.some(r=>!r.staticPass)||consistency.some(r=>!r.pass))process.exitCode=1;
