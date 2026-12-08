// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState } from 'react';

export default function MagneticButton({children='立即预览',onClick = undefined,disabled=false,className = ''} = {}) {
  const [offset,setOffset]=useState({x:0,y:0,r:0});
  function move(e){if(disabled||e.pointerType==='touch'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const b=e.currentTarget.getBoundingClientRect();const x=(e.clientX-b.left-b.width/2)/(b.width/2),y=(e.clientY-b.top-b.height/2)/(b.height/2);setOffset({x:Math.max(-8,Math.min(8,x*8)),y:Math.max(-8,Math.min(8,y*8)),r:x*3});}
  return <div className={`ui-btn-03 ${className}`}>
    <div className="sensor" onPointerMove={move} onPointerLeave={()=>setOffset({x:0,y:0,r:0})}><button type="button" disabled={disabled} onClick={onClick} style={{transform:`translate(${offset.x}px,${offset.y}px) rotate(${offset.r}deg)`}}><span>{children}</span></button></div>
    <style>{`.ui-btn-03{position:relative;display:grid;place-items:center;width:100%;height:100%;font-family:ui-sans-serif,system-ui,sans-serif;color:inherit;box-sizing:border-box} .ui-btn-03 *{box-sizing:border-box} .ui-btn-03 button,.ui-btn-03 input{font:inherit} .ui-btn-03 button{cursor:pointer} .ui-btn-03 button:disabled{opacity:.45;cursor:not-allowed} .ui-btn-03 :focus-visible{outline:2px solid #E86AFD;outline-offset:5px}
.ui-btn-03 .sensor{padding:48px}.ui-btn-03 button{height:44px;border:0;border-radius:14px;padding:0 24px;color:#fff;background:#5A1FFB;transition:transform 300ms cubic-bezier(.2,.8,.2,1)}.ui-btn-03 button span{display:block;transition:scale .1s}.ui-btn-03 button:active span{scale:.96}
@media(prefers-reduced-motion:reduce){.ui-btn-03 *,.ui-btn-03 *::before,.ui-btn-03 *::after{animation:none!important;transition:none!important}}.ui-btn-03 button:disabled{transform:none!important}.ui-btn-03 button:disabled span{scale:1}@media(prefers-reduced-motion:reduce){.ui-btn-03 button{transform:none!important}.ui-btn-03 button span{scale:1!important}}@media(prefers-reduced-motion:reduce){.ui-btn-03,.ui-btn-03::before,.ui-btn-03::after,.ui-btn-03 *,.ui-btn-03 *::before,.ui-btn-03 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
