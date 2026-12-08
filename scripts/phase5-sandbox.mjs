// MIT · Copyright (c) 2026 StarLynk · 本站原创
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {parse} from '@babel/parser';
import {transform} from 'esbuild';
import {getPropConsoleModel,createLiveExport,parseDefaultLiteral} from '../src/utils/propConsole.js';
import {getExportApi,serializePropValue} from '../src/utils/prepareExportSource.js';
const root='/workspace/starlynk-quality-phase5',sandbox=root+'/export-sandbox';
const catalog=JSON.parse(fs.readFileSync('src/data/catalog.json'));
const expanded=Object.fromEntries(JSON.parse(fs.readFileSync(root+'/todo-ids.json')).todo.map(id=>[id,true]));
const priority=[];
const ids=[...new Set([...priority,...Object.keys(expanded)])],snapshots={},checks=[];
fs.mkdirSync(sandbox+'/src/changed',{recursive:true});fs.mkdirSync(root+'/prompts',{recursive:true});
for(const id of ids){
 const item=catalog.find(x=>x.id===id),source=fs.readFileSync(`src/library/${id}.jsx`,'utf8'),model=getPropConsoleModel(source,id),values={...model.defaults};
 for(const c of model.controls){
  const v=c.initialValue;
  if(['text','textarea'].includes(c.type))values[c.name]=v+' · 星链';
  else if(c.type==='boolean')values[c.name]=true;
  else if(c.type==='color')values[c.name]='#16a085';
  else if(c.type==='number')values[c.name]=Math.min(c.max??Infinity,Math.max(c.min??0,v+(v>=100?137:1)));
  else if(c.type==='array')values[c.name]=v.map(x=>typeof x==='string'?x+'·新':x);
 }
 for(const c of model.controls.filter(c=>c.type==='select'))values[c.name]=(c.optionsFrom?values[c.optionsFrom]:c.options).at(-1);
 const snap=createLiveExport({source,item,model,knobValues:values,dark:true});
 const api=getExportApi(snap.exportedSource),tree=parse(snap.exportedSource,{sourceType:'module',plugins:['jsx']}),original=parse(source,{sourceType:'module',plugins:['jsx']});
 const fn=t=>t.program.body.find(n=>n.type==='ExportDefaultDeclaration').declaration;
 assert.equal(snap.exportedSource.slice(fn(tree).body.start,fn(tree).body.end),source.slice(fn(original).body.start,fn(original).body.end));
 for(const [k,v]of Object.entries(snap.knobValues)){
  const before=model.api.props.find(p=>p.name===k),after=api.props.find(p=>p.name===k);
  assert.deepEqual(parseDefaultLiteral(after.defaultValue).value,/^undefined/.test(before.defaultValue)?undefined:v,id+' '+k);
  assert.ok(snap.generatedPrompt.includes(`${k} = ${serializePropValue(v)}`));
 }
 for(const s of ['舞台','外观','文案/内容','动效/交互','禁止','验收','当前参数'])assert.equal(snap.generatedPrompt.split(`【${s}】`).length,2,id+' '+s);
 await transform(snap.exportedSource,{loader:'jsx',jsx:'automatic'});
 fs.writeFileSync(sandbox+`/src/changed/${id}.jsx`,snap.exportedSource);
 fs.writeFileSync(root+`/prompts/${id}.txt`,snap.generatedPrompt);
 snapshots[id]=snap.knobValues;checks.push({id,compile:true,bodyPreserved:true,defaultsAndUsage:true,promptSectionsAndValues:true,knobValues:snap.knobValues});
}
fs.writeFileSync(sandbox+'/src/snapshots.json',JSON.stringify(snapshots));
fs.writeFileSync(sandbox+'/src/main.jsx',`import React,{Suspense,useEffect,useState} from 'react';import{createRoot}from'react-dom/client';import snapshots from './snapshots.json';import items from './items.json';import './style.css';
const modules=import.meta.glob(['./components/*.jsx','./changed/*.jsx']);const params=new URLSearchParams(location.search),changed=params.get('changed')==='1',bare=params.get('bare')==='1',ids=params.get('ids')?.split(','),dark=params.get('dark')!=='0';
const selected=items.filter(i=>(!ids||ids.includes(i.id))&&(!changed||snapshots[i.id]));const components=Object.fromEntries(selected.map(i=>[i.id,React.lazy(modules['./'+(changed?'changed':'components')+'/'+i.id+'.jsx'])]));
window.__proofErrors=[];window.__events=[];window.__mounted=[];addEventListener('error',e=>window.__proofErrors.push(e.message));addEventListener('unhandledrejection',e=>window.__proofErrors.push(String(e.reason)));
class Boundary extends React.Component{state={error:null};static getDerivedStateFromError(e){return{error:String(e)}}componentDidCatch(e){window.__proofErrors.push(String(e))}render(){return this.state.error?<pre data-failed>{this.state.error}</pre>:this.props.children}}
function Mark({id}){useEffect(()=>{window.__mounted.push(id)},[]);return null}
function App(){const[props,setProps]=useState({}),[key,setKey]=useState(0);window.__setProps=(next,remount=false)=>{setProps(next);if(remount)setKey(n=>n+1)};return <main className="proof">{selected.map(i=>{const C=components[i.id];return <section data-id={i.id} key={i.id}><h2>{i.id} · {changed?'changed':'default'} · {bare?'bare import':'usage'}</h2><div className={'stage'+(!dark?' light':'')}><Boundary><Suspense fallback={<p data-pending>Loading</p>}><C key={key} {...(changed&&!bare?snapshots[i.id]:{})} dark={dark} {...props} onCheckedChange={value=>window.__events.push(value)} onChange={value=>window.__events.push(value)} onClick={()=>window.__events.push('click')}/><Mark id={i.id}/></Suspense></Boundary></div></section>})}</main>};createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);`);
fs.writeFileSync(root+'/logs/sandbox-static.json',JSON.stringify({defaultExports:300,changedExports:checks.length,checks},null,2));
console.log('Prepared 300 default exports + '+ids.length+' changed exports with their actual usage props');

// Phase 5 proof stages are black/white, matching the product stage contract.
const stylePath=sandbox+'/src/style.css';
fs.writeFileSync(stylePath,fs.readFileSync(stylePath,'utf8').replaceAll('#181818','#000').replaceAll('#f7f7f7','#fff'));
