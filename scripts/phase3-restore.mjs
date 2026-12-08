import fs from 'node:fs';
import path from 'node:path';
import {spawn} from 'node:child_process';
const root=process.env.PHASE3_ROOT||'/workspace/starlynk-quality-phase3';
const ids=['btn-01','btn-04','txt-04','txt-05','bg-06','card-01','load-01','int-01','cmp-03'];
const contract=`Implement one original, self-contained, drop-in React + Tailwind default-export .jsx file that matches the following StarLynk prompt exactly, including current parameter values as defaults. Inline scoped CSS is allowed. Only React imports; no animation/UI library, external assets or site helpers. Preserve MIT · Copyright (c) 2026 StarLynk · 本站原创. Do not read or copy any site/library files, earlier outputs or sources. Do not use any tools or inspect the filesystem. Return ONLY the full JSX source without Markdown or commentary. This is a prompt-only restoration trial; implement from the supplied text. The current-parameters section is authoritative.\n\n`;
fs.mkdirSync(root+'/logs',{recursive:true});
async function trial(id){
 const dir=root+'/restored/'+id,prompt=contract+fs.readFileSync(dir+'/prompt.txt','utf8');
 fs.writeFileSync(dir+'/request.txt',prompt);
 const args=['exec','--skip-git-repo-check','--ephemeral','--json','-m','gpt-6.1-sol','-c','model_reasoning_effort="high"','-c','features.shell_tool=false','-c','features.unified_exec=false','-c','features.multi_agent=false','-c','features.apps=false','-s','read-only','-C',dir,'-o',dir+'/response.txt','-'];
 const start=Date.now(),log=fs.openSync(dir+'/cli.jsonl','w'),err=fs.openSync(dir+'/cli.stderr.log','w');
 const child=spawn('codex',args,{stdio:['pipe',log,err]});child.stdin.end(prompt);
 const rc=await new Promise(resolve=>child.on('exit',resolve));fs.closeSync(log);fs.closeSync(err);
 let source=fs.existsSync(dir+'/response.txt')?fs.readFileSync(dir+'/response.txt','utf8'):'';
 const fenced=source.match(/^```(?:jsx|javascript)?\s*\n([\s\S]*?)\n```\s*$/);if(fenced)source=fenced[1];
 fs.writeFileSync(dir+'/Component.jsx',source);
 const events=fs.readFileSync(dir+'/cli.jsonl','utf8').split('\n').filter(Boolean).map(l=>{try{return JSON.parse(l)}catch{return {raw:l}}});
 const toolEvents=events.filter(e=>e.item&&/command|tool|mcp/i.test(e.item.type));
 const metadata={id,model:'gpt-6.1-sol',reasoning:'high',provider:'custom',baseURL:'https://ckffai.com/v1',rc,elapsedMs:Date.now()-start,bytes:source.length,toolEvents,args,eventsFile:dir+'/cli.jsonl'};
 fs.writeFileSync(dir+'/metadata.json',JSON.stringify(metadata,null,2));
 console.log(JSON.stringify(metadata));
 return metadata;
}
// Separate, independent prompt-only CLI trials, explicitly requested by Phase 3.
const queue=[...ids],results=[];
await Promise.all(Array.from({length:3},async()=>{while(queue.length){const id=queue.shift();results.push(await trial(id));}}));
fs.writeFileSync(root+'/results/restore-generation.json',JSON.stringify(results,null,2));
