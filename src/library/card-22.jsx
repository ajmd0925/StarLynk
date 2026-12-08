// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState, useRef, useEffect } from 'react';

export default function Card22({ title = "向有光的地方",dark=false} = {}){
const [lit,setLit]=useState(false);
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
return <div className="ui-card-22 sl-card22" data-dark={dark}>
<button type="button" className="night" aria-pressed={lit} onClick={()=>setLit(v=>!v)} onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset} onBlur={reset}><span className="lamp" aria-hidden="true"/><span className="top">夜航手记 <b>北纬 31°</b></span><span className="route" aria-hidden="true"><i/><b>✦</b><i/></span><strong>{title}</strong><span className="sub">下一站，也许就在眼前。</span><span className="foot">{lit?'中央灯光已保持':'轻点，留一束航灯'} <b aria-hidden="true">⌁</b></span></button>
<style>{`.sl-card22{--paper:var(--card-paper);--card-paper:#fff;--ink:#28303b;--muted:#647080;--accent:color-mix(in srgb,var(--color-5,#5A1FFB) 78%,var(--ink));--wash:color-mix(in srgb,var(--color-1,#FCAEFB) 20%,var(--paper));--line:color-mix(in srgb,var(--ink) 14%,var(--paper));position:relative;display:grid;place-items:center;width:100%;height:100%;min-width:0;font:13px/1.5 ui-sans-serif,system-ui,sans-serif;color:var(--ink);isolation:isolate}.sl-card22[data-dark=true]{--card-paper:#fff;--ink:#28303b;--muted:#647080;--accent:color-mix(in srgb,var(--color-5,#5A1FFB) 78%,var(--ink))}.sl-card22 *,.sl-card22 *::before,.sl-card22 *::after{box-sizing:border-box}.sl-card22 h3,.sl-card22 p{margin:0}.sl-card22 button,.sl-card22 input{font:inherit;color:inherit}.sl-card22 button{cursor:pointer;-webkit-tap-highlight-color:transparent}.sl-card22 :focus-visible{outline:3px solid var(--accent);outline-offset:4px}.sl-card22 [hidden]{display:none!important}

.sl-card22 .night{position:relative;isolation:isolate;overflow:hidden;width:min(280px,calc(100% - 40px));height:194px;padding:19px 22px;border:1px solid #ffffff35;border-radius:17px;background:linear-gradient(145deg,var(--color-6,#430FC9),var(--color-5,#5A1FFB) 55%,var(--color-6,#430FC9));color:#f8f8ff;text-align:left}.sl-card22 .lamp{position:absolute;inset:0;z-index:-1;background:radial-gradient(circle 125px at var(--x,50%) var(--y,45%),color-mix(in srgb,var(--color-3,#C481FB) 48%,transparent),transparent);opacity:.18;transition:opacity .3s}.sl-card22 .night:before{content:'';position:absolute;inset:0;z-index:-1;background-image:radial-gradient(#ffffff35 1px,transparent 1px);background-size:15px 15px;opacity:.35}.sl-card22 .night:is(:hover,:focus-visible,[aria-pressed=true]) .lamp{opacity:1}.sl-card22 .night[aria-pressed=true]:not(:hover) .lamp{background-position:center}.sl-card22 .top,.sl-card22 .foot{display:flex;justify-content:space-between;font-size:9px;color:#cbd2e1}.sl-card22 .top b{font-weight:400}.sl-card22 .route{display:flex;align-items:center;gap:13px;height:61px}.sl-card22 .route i{width:53px;height:1px;background:#ffffff50;transform:rotate(-10deg)}.sl-card22 .route b{font-size:27px;color:var(--color-1,#FCAEFB)}.sl-card22 .night strong{display:block;font-size:19px}.sl-card22 .sub{display:block;font-size:10px;color:#cbd2e1;margin-top:5px}.sl-card22 .foot{margin-top:16px}.sl-card22 .foot b{font-size:18px;line-height:1}
.ui-card-22 .night{height:auto;min-height:208px;border-color:#b0b9d255} .ui-card-22 .top,.ui-card-22 .foot{font-size:11px;gap:10px} .ui-card-22 .sub{font-size:12px;line-height:1.65}
.ui-card-22 h3,.ui-card-22 strong,.ui-card-22 p,.ui-card-22 .sub{overflow-wrap:anywhere} .ui-card-22 button{touch-action:manipulation}
@media(prefers-reduced-motion:reduce){.sl-card22,.sl-card22::before,.sl-card22::after,.sl-card22 *,.sl-card22 *::before,.sl-card22 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}.sl-card22 .lamp{background:radial-gradient(circle at 50% 45%,#ffffff28,transparent)!important}}@media(prefers-reduced-motion:reduce){.ui-card-22,.ui-card-22::before,.ui-card-22::after,.ui-card-22 *,.ui-card-22 *::before,.ui-card-22 *::after{animation:none!important;transition:none!important}}`}</style>
</div>;
}
