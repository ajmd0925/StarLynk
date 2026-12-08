// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState, useRef, useEffect } from 'react';

export default function Card23({ title = "慢一点\n也很好。",dark=false} = {}){
const [saved,setSaved]=useState(false);
const frame=useRef(0),point=useRef(null);
useEffect(()=>{
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 function sync(){if(media.matches){cancelAnimationFrame(frame.current);frame.current=0;const node=point.current?.node;if(node)for(const p of ['--x','--y','--rx','--ry','--mx','--my'])node.style.removeProperty(p);}}
 media.addEventListener('change',sync);
 return()=>{cancelAnimationFrame(frame.current);media.removeEventListener('change',sync);};
},[]);
function move(e){
 if(e.pointerType==='touch'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const node=e.currentTarget,b=node.getBoundingClientRect();
 point.current={node,x:Math.max(0,Math.min(1,(e.clientX-b.left)/b.width)),y:Math.max(0,Math.min(1,(e.clientY-b.top)/b.height))};
 if(frame.current)return;
 frame.current=requestAnimationFrame(()=>{frame.current=0;const {node,x,y}=point.current;if(!node.isConnected)return;node.style.setProperty('--x',x*100+'%');node.style.setProperty('--y',y*100+'%');node.style.setProperty('--rx',(.5-y)*8+'deg');node.style.setProperty('--ry',(x-.5)*8+'deg');node.style.setProperty('--mx',(x-.5)*12+'px');node.style.setProperty('--my',(y-.5)*12+'px');});
}
function reset(e){cancelAnimationFrame(frame.current);frame.current=0;for(const p of ['--x','--y','--rx','--ry','--mx','--my'])e.currentTarget.style.removeProperty(p);}
return <div className="ui-card-23 sl-card23" data-dark={dark}>
<button type="button" className="sleeve" aria-pressed={saved} onClick={()=>setSaved(v=>!v)} onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset} onBlur={reset}><span className="disk" aria-hidden="true"><i/></span><span className="edition">午后声音档案 / 023</span><span className="cover"><b>{title}</b><span>给耳朵的一封信</span></span><span className="badge">{saved?'已收藏 ✓':'收藏这张 ↗'}</span></button>
<style>{`.sl-card23{--paper:var(--card-paper);--card-paper:#fff;--ink:#28303b;--muted:#647080;--accent:color-mix(in srgb,var(--color-5,#5A1FFB) 78%,var(--ink));--wash:color-mix(in srgb,var(--color-1,#FCAEFB) 20%,var(--paper));--line:color-mix(in srgb,var(--ink) 14%,var(--paper));position:relative;display:grid;place-items:center;width:100%;height:100%;min-width:0;font:13px/1.5 ui-sans-serif,system-ui,sans-serif;color:var(--ink);isolation:isolate}.sl-card23[data-dark=true]{--card-paper:#202b3b;--ink:#f2f4fa;--muted:#bec8d6;--accent:color-mix(in srgb,var(--color-3,#C481FB) 70%,var(--ink))}.sl-card23 *,.sl-card23 *::before,.sl-card23 *::after{box-sizing:border-box}.sl-card23 h3,.sl-card23 p{margin:0}.sl-card23 button,.sl-card23 input{font:inherit;color:inherit}.sl-card23 button{cursor:pointer;-webkit-tap-highlight-color:transparent}.sl-card23 :focus-visible{outline:3px solid var(--accent);outline-offset:4px}.sl-card23 [hidden]{display:none!important}

.sl-card23 .sleeve{position:relative;width:min(264px,calc(100% - 52px));height:184px;padding:0;border:0;border-radius:8px;background:var(--wash);box-shadow:0 10px 22px #14253b1a;text-align:left;transform:perspective(700px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transform-style:preserve-3d;transition:transform .22s}.sl-card23 .disk{position:absolute;right:-12px;top:14px;width:155px;height:155px;border-radius:50%;background:repeating-radial-gradient(circle,#293247 0 2px,#3f495e 3px 4px);box-shadow:0 4px 9px #14253b2a;transition:translate .35s}.sl-card23 .disk i{position:absolute;inset:56px;border-radius:50%;background:var(--color-2,#E86AFD);border:13px solid var(--color-1,#FCAEFB)}.sl-card23 .edition{position:absolute;top:12px;left:15px;font-size:8px;letter-spacing:.1em;z-index:1}.sl-card23 .cover{position:absolute;inset:0 30% 0 0;border:1px solid var(--line);border-radius:8px 0 0 8px;background:var(--paper);padding:43px 18px 15px;display:flex;flex-direction:column;gap:14px}.sl-card23 .cover b{font-size:23px;line-height:1.35;letter-spacing:.04em}.sl-card23 .cover>span{font-size:9px;color:var(--muted)}.sl-card23 .badge{position:absolute;bottom:16px;right:10px;font-size:9px;writing-mode:vertical-rl;color:var(--accent);transform:translateZ(18px)}.sl-card23 .sleeve:is(:hover,:focus-visible) .disk{translate:7px 0}.sl-card23 .sleeve:focus-visible{--rx:-3deg;--ry:3deg}
.ui-card-23 .cover b{font-size:22px;line-height:1.5;white-space:pre-line} .ui-card-23 .edition{font-size:10px} .ui-card-23 .cover>span{font-size:11px} .ui-card-23 .badge{font-size:11px}
.ui-card-23 h3,.ui-card-23 strong,.ui-card-23 p,.ui-card-23 .sub{overflow-wrap:anywhere} .ui-card-23 button{touch-action:manipulation}
@media(prefers-reduced-motion:reduce){.sl-card23,.sl-card23::before,.sl-card23::after,.sl-card23 *,.sl-card23 *::before,.sl-card23 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}.sl-card23 .sleeve{transform:none!important}.sl-card23 .disk{translate:none!important}}@media(prefers-reduced-motion:reduce){.ui-card-23,.ui-card-23::before,.ui-card-23::after,.ui-card-23 *,.ui-card-23 *::before,.ui-card-23 *::after{animation:none!important;transition:none!important}}`}</style>
</div>;
}
