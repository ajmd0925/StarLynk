// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState } from 'react';

export default function Card9({title='风景，偶尔失序'} = {}){
const [scattered,setScattered]=useState(false);
return <div className="ui-card-09 sl-card9">
<button type="button" className="landscape" aria-pressed={scattered} onClick={()=>setScattered(v=>!v)}><span className="picture" aria-hidden="true">{Array.from({length:7},(_,i)=><i key={i} style={{'--i':i,'--shift':`${[7,-8,12,-5,9,-11,5][i]}px`,'--rotate':`${[1,-2,2,-1,2,-2,1][i]}deg`}}><b/></i>)}</span><span className="caption"><strong>{title}</strong><span>点击{scattered?'还原':'拆散'} <b aria-hidden="true">↗</b></span></span></button>

<style>{`.sl-card9{position:relative;display:grid;place-items:center;width:100%;height:100%;min-width:0;font:13px/1.5 ui-sans-serif,system-ui,sans-serif;color:#28303b;isolation:isolate}.sl-card9 *,.sl-card9 *::before,.sl-card9 *::after{box-sizing:border-box}.sl-card9 h3,.sl-card9 p{margin:0}.sl-card9 button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}.sl-card9 :focus-visible{outline:3px solid var(--color-5,#5A1FFB);outline-offset:5px}.sl-card9 .muted{color:#68707c;font-size:11px}

.sl-card9 .landscape{width:min(272px,calc(100% - 44px));border:1px solid #fff;background:#fff;border-radius:13px;padding:8px;box-shadow:0 10px 25px #28303b10;text-align:left;overflow:visible}.sl-card9 .picture{position:relative;display:flex;height:133px;background:#f3f7f4;border-radius:8px;isolation:isolate}.sl-card9 .picture i{position:relative;flex:1;overflow:hidden;transition:transform .6s cubic-bezier(.2,.8,.2,1),filter .6s;transition-delay:calc(var(--i)*20ms)}.sl-card9 .picture i:first-child{border-radius:8px 0 0 8px}.sl-card9 .picture i:last-child{border-radius:0 8px 8px 0}.sl-card9 .picture b{position:absolute;inset:0;left:calc(var(--i)*-100%);width:700%;background:radial-gradient(circle at 72% 27%,#fff9d9 0 12%,transparent 12.5%),linear-gradient(152deg,transparent 50%,var(--color-3,#C481FB) 50.5% 65%,transparent 65.5%),linear-gradient(28deg,var(--color-5,#5A1FFB) 0 40%,transparent 40.5%),linear-gradient(140deg,var(--color-1,#FCAEFB),#e1f9f4)}
.sl-card9 .caption{display:flex;flex-direction:column;gap:4px;padding:12px 7px 5px}.sl-card9 strong{font-size:14px}.sl-card9 .caption>span{font-size:10px;color:#68707c;display:flex;justify-content:space-between}.sl-card9 .caption b{color:var(--color-5,#5A1FFB)}.sl-card9 .landscape:is(:hover,:focus-visible,[aria-pressed=true]) i{transform:translateY(var(--shift)) rotate(var(--rotate));filter:saturate(.45)}

.ui-card-09 .caption{gap:6px;padding:14px 8px 7px} .ui-card-09 .caption>span{font-size:11px} .ui-card-09 .landscape{border-color:#c7b5d450} .ui-card-09 .picture i{transition-duration:.45s}
.ui-card-09 h3,.ui-card-09 strong,.ui-card-09 p,.ui-card-09 .sub{overflow-wrap:anywhere} .ui-card-09 button{touch-action:manipulation}
@media(prefers-reduced-motion:reduce){.sl-card9,.sl-card9::before,.sl-card9::after,.sl-card9 *,.sl-card9 *::before,.sl-card9 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}.sl-card9 .picture i{transform:none!important}}@media(prefers-reduced-motion:reduce){.ui-card-09,.ui-card-09::before,.ui-card-09::after,.ui-card-09 *,.ui-card-09 *::before,.ui-card-09 *::after{animation:none!important;transition:none!important}}`}</style></div>;
}
