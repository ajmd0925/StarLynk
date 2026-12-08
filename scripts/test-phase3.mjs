// Run from ui-share-site. Requires Chromium; PHASE3_ROOT may select another output directory.
import fs from 'node:fs';
import {spawn} from 'node:child_process';
const root=process.env.PHASE3_ROOT||'/workspace/starlynk-quality-phase3',sandbox=root+'/export-sandbox-changed';
async function run(cmd,args,cwd=process.cwd(),env={}){const p=spawn(cmd,args,{cwd,env:{...process.env,...env},stdio:'inherit'});const rc=await new Promise(r=>p.on('exit',r));if(rc!==0)throw Error(`${cmd} exited ${rc}`);}
await run('node',['scripts/phase3-generate.mjs']);
if(process.argv.includes('--restore'))await run('node',['scripts/phase3-restore.mjs']);
const ids=['btn-01','btn-04','txt-04','txt-05','bg-06','card-01','load-01','int-01','cmp-03'];
fs.mkdirSync(sandbox+'/src/restored',{recursive:true});
for(const id of ids){const file=`${root}/restored/${id}/Component.jsx`;if(fs.existsSync(file))fs.copyFileSync(file,`${sandbox}/src/restored/${id}.jsx`);}
await run('npm',['install','--no-audit','--no-fund'],sandbox);
await run('npm',['run','build'],sandbox);
const port=process.env.PHASE3_PORT||'5191';
const server=spawn('npm',['exec','vite','preview','--','--host','127.0.0.1','--port',port,'--strictPort'],{cwd:sandbox,stdio:'inherit',detached:true});
const env={PHASE3_URL:`http://127.0.0.1:${port}`};
try{
 let ready=false;for(let i=0;i<60;i++){if(server.exitCode!==null)throw Error('preview server stopped');try{const r=await fetch(env.PHASE3_URL);if(r.ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,250));}if(!ready)throw Error('preview server unavailable');
 await run('node',['scripts/phase3-mount.mjs'],process.cwd(),env);
 if(ids.every(id=>fs.existsSync(`${root}/restored/${id}/Component.jsx`))){await run('node',['scripts/phase3-observe.mjs'],process.cwd(),env);await run('node',['scripts/phase3-interactions.mjs'],process.cwd(),env);}
}finally{try{process.kill(-server.pid,'SIGTERM')}catch{}}
// B2 visual review/scoring is intentionally manual, following the predeclared rubric.
