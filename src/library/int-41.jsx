// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useEffect, useRef, useState } from 'react';

export default function Interaction41({ title = "轻点水面", dark = false } = {}) {
  useEffect(()=>{const media=matchMedia('(prefers-reduced-motion: reduce)');const sync=()=>{if(media.matches){clearTimeout(timer.current);setRipple(null)}};media.addEventListener('change',sync);return()=>media.removeEventListener('change',sync);},[]);
  const [count,setCount]=useState(0),[ripple,setRipple]=useState(null);
  const timer=useRef();
  useEffect(()=>()=>clearTimeout(timer.current),[]);
  function activate(event) {
    setCount(v=>v+1);
    clearTimeout(timer.current);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {setRipple(null);return;}
    const box=event.currentTarget.getBoundingClientRect();
    const x=event.detail ? (event.clientX-box.left)*event.currentTarget.clientWidth/box.width : event.currentTarget.clientWidth/2;
    const y=event.detail ? (event.clientY-box.top)*event.currentTarget.clientHeight/box.height : event.currentTarget.clientHeight/2;
    setRipple({x,y,key:performance.now()});
    timer.current=setTimeout(()=>setRipple(null),650);
  }
  return <div className="ui-int-41 sl-int41" data-dark={dark} style={{'--ink':dark?'#f4eefc':'#38294b','--paper':dark?'#3f2b55':'#fffcff'}}>
    <div className="panel ripple-panel"><button type="button" className="pond" onClick={activate}><span className="pond-rings" aria-hidden="true"/>{ripple&&<i key={ripple.key} className="ripple" style={{left:ripple.x,top:ripple.y}} aria-hidden="true"/>}<strong>{title}</strong><small>把心事化作一圈涟漪</small></button><p className="status" role="status">{count?`已留下 ${count} 次轻柔落点`:'水面安静，等你轻点'}</p></div>
    <style>{`.sl-int41{position:relative;display:grid;place-items:center;width:100%;height:100%;min-width:0;font:13px/1.5 ui-sans-serif,system-ui,sans-serif;color:var(--ink);isolation:isolate}.sl-int41 *,.sl-int41 *::before,.sl-int41 *::after{box-sizing:border-box}.sl-int41 button,.sl-int41 input{font:inherit}.sl-int41 button{cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}.sl-int41 button:disabled{opacity:.45;cursor:not-allowed}.sl-int41 :focus-visible{outline:3px solid var(--color-4,#A54BF8);outline-offset:4px}.sl-int41 .panel{position:relative;width:min(280px,calc(100% - 40px));padding:20px;border:1px solid color-mix(in srgb,var(--color-3,#C481FB) 35%,transparent);border-radius:18px;background:var(--paper)}.sl-int41 .title{display:block;font-size:12px;font-weight:600;margin:0 0 16px}.sl-int41 .status{font-size:10px;line-height:1.6;min-height:16px;margin:14px 0 0;opacity:.75}.sl-int41 .action{position:relative;min-height:44px;border:0;border-radius:12px;background:var(--color-5,#5A1FFB);color:#fff;padding:10px 18px;font-weight:600}.sl-int41 .quiet{padding:7px 11px;border-radius:9px;border:1px solid var(--color-3,#C481FB);background:transparent;color:var(--ink);font-size:11px}.sl-int41 .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.sl-int41 svg{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.sl-int41 .ripple-panel{padding:15px}.sl-int41 .pond{position:relative;isolation:isolate;overflow:hidden;width:100%;height:135px;border:1px solid var(--color-3,#C481FB);border-radius:50% 50% 42% 48%;background:color-mix(in srgb,var(--color-1,#FCAEFB) 20%,var(--paper));color:var(--ink)}.sl-int41 .pond strong,.sl-int41 .pond small{position:relative;display:block;z-index:1;pointer-events:none}.sl-int41 strong{font-size:13px}.sl-int41 small{font-size:9px;margin-top:8px;opacity:.6}.sl-int41 .pond-rings{position:absolute;inset:20px 25px;border:1px solid color-mix(in srgb,var(--color-3,#C481FB) 35%,transparent);border-radius:50%}.sl-int41 .ripple{position:absolute;width:20px;height:20px;border:1px solid var(--color-4,#A54BF8);border-radius:50%;pointer-events:none;animation:sl-int41-ripple .65s ease-out 1;transform:translate(-50%,-50%)}@keyframes sl-int41-ripple{from{transform:translate(-50%,-50%) scale(.2);opacity:1}to{transform:translate(-50%,-50%) scale(15);opacity:0}}.sl-int41 .status{text-align:center;margin-top:10px}.ui-int-41 small{font-size:12px;opacity:.8;line-height:1.7} .ui-int-41 strong{font-size:15px} .ui-int-41 .pond{overflow:hidden}
.ui-int-41 .status{font-size:12px;line-height:1.7;opacity:.85;overflow-wrap:anywhere} .ui-int-41 .title,.ui-int-41 h3,.ui-int-41 strong{overflow-wrap:anywhere} .ui-int-41 button{touch-action:manipulation}
@media(prefers-reduced-motion:reduce){.sl-int41 .ripple{display:none}}
@media(prefers-reduced-motion:reduce){.sl-int41,.sl-int41::before,.sl-int41::after,.sl-int41 *,.sl-int41 *::before,.sl-int41 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}@media(prefers-reduced-motion:reduce){.ui-int-41,.ui-int-41::before,.ui-int-41::after,.ui-int-41 *,.ui-int-41 *::before,.ui-int-41 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
