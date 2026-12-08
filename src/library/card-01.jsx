// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState, useEffect } from 'react';

export default function GlassTilt({title='组件预览',dark=true,className = '',description='一点轻盈的质感，让每一次交互都更自然。',symbol='✧',maxTilt=6} = {}) {
  const reset=()=>setPos({x:50,y:50,rx:0,ry:0});
  useEffect(()=>{const media=matchMedia('(prefers-reduced-motion: reduce)');const sync=()=>{if(media.matches)reset();};sync();media.addEventListener('change',sync);return()=>media.removeEventListener('change',sync);},[]);
  const [pos,setPos]=useState({x:50,y:50,rx:0,ry:0});function move(e){if(e.pointerType==='touch'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const b=e.currentTarget.getBoundingClientRect();const x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;setPos({x:x*100,y:y*100,rx:(.5-y)*Math.max(0,maxTilt)*2,ry:(x-.5)*Math.max(0,maxTilt)*2});}
  return <div className={`ui-card-01 ${className}`}>
    <div className="glass" tabIndex={0} onPointerMove={move} onPointerCancel={reset} onBlur={reset} onPointerLeave={reset} style={{color:dark?"white":"#48256d","--glass-edge":dark?"#ffffff55":"#79578e44","--muted":dark?"#f7eaffb3":"#79578e","--x":pos.x+"%","--y":pos.y+"%",transform:`perspective(900px) rotateX(${pos.rx}deg) rotateY(${pos.ry}deg)`}}><div className="glass-symbol" aria-hidden="true">{symbol}</div><h3>{title}</h3><p>{description}</p></div>
    <style>{`.ui-card-01{position:relative;display:grid;place-items:center;width:100%;height:100%;font-family:ui-sans-serif,system-ui,sans-serif;color:inherit;box-sizing:border-box} .ui-card-01 *{box-sizing:border-box} .ui-card-01 button,.ui-card-01 input{font:inherit} .ui-card-01 button{cursor:pointer} .ui-card-01 button:disabled{opacity:.45;cursor:not-allowed} .ui-card-01 :focus-visible{outline:2px solid #E86AFD;outline-offset:5px}
.ui-card-01 .glass{width:min(320px,85%);padding:24px;border:1px solid var(--glass-edge);border-radius:20px;background:radial-gradient(circle at var(--x) var(--y),#ffffff35,transparent 65%),#ffffff18;backdrop-filter:blur(16px);color:white;transition:transform .3s;box-shadow:0 12px 30px #430fc91a}.ui-card-01 .glass-symbol{font-size:32px;margin-bottom:16px}.ui-card-01 h3{font-size:18px;overflow-wrap:anywhere;margin:0 0 8px}.ui-card-01 p{font-size:13px;line-height:1.8;overflow-wrap:anywhere;margin:0;color:var(--muted)}
@media(prefers-reduced-motion:reduce){.ui-card-01 *,.ui-card-01 *::before,.ui-card-01 *::after{animation:none!important;transition:none!important}.ui-card-01 .glass{transform:none!important}}@media(prefers-reduced-motion:reduce){.ui-card-01,.ui-card-01::before,.ui-card-01::after,.ui-card-01 *,.ui-card-01 *::before,.ui-card-01 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
