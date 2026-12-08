// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState, useEffect, useRef } from 'react';

export default function StarClick({children='确认',onClick = undefined,disabled=false,className = ''} = {}) {
  const [particles,setParticles]=useState([]),[pressed,setPressed]=useState(false);const timer=useRef();
  useEffect(()=>{
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    const clear=()=>{if(media.matches){setParticles([]);setPressed(false);}};
    media.addEventListener('change',clear);
    return()=>{clearTimeout(timer.current);media.removeEventListener('change',clear);};
  },[]);
  function click(e){setPressed(true);clearTimeout(timer.current);timer.current=setTimeout(()=>setPressed(false),250);if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const b=e.currentTarget.getBoundingClientRect();const x=e.detail?e.clientX-b.left:b.width/2,y=e.detail?e.clientY-b.top:b.height/2;setParticles(v=>[...v,...Array.from({length:10},(_,i)=>{const a=i*Math.PI/5,d=24+Math.random()*16;return{id:crypto.randomUUID(),x,y,dx:Math.cos(a)*d,dy:Math.sin(a)*d,color:['#fff','#FCAEFB','#E86AFD','#5A1FFB'][i%4]}})]);}onClick?.(e);}
  return <div className={`ui-btn-05 ${className}`}>
    <div className="burst-wrap"><button type="button" disabled={disabled} onClick={click} className={pressed?"pressed":""}>{children}</button>{particles.map(p=><i aria-hidden="true" key={p.id} style={{left:p.x,top:p.y,background:p.color,"--dx":p.dx+"px","--dy":p.dy+"px"}} onAnimationEnd={()=>setParticles(v=>v.filter(x=>x.id!==p.id))}/>)}</div>
    <style>{`.ui-btn-05{position:relative;display:grid;place-items:center;width:100%;height:100%;font-family:ui-sans-serif,system-ui,sans-serif;color:inherit;box-sizing:border-box} .ui-btn-05 *{box-sizing:border-box} .ui-btn-05 button,.ui-btn-05 input{font:inherit} .ui-btn-05 button{cursor:pointer} .ui-btn-05 button:disabled{opacity:.45;cursor:not-allowed} .ui-btn-05 :focus-visible{outline:2px solid #E86AFD;outline-offset:5px}
.ui-btn-05 .burst-wrap{position:relative}.ui-btn-05 button{height:44px;padding:0 32px;background:#A54BF8;color:white;border:0;border-radius:12px}.ui-btn-05 .pressed{animation:ui-star-press .25s ease}.ui-btn-05 i{position:absolute;width:3px;height:3px;pointer-events:none;border-radius:50%;animation:ui-star .5s ease-out forwards}@keyframes ui-star{to{transform:translate(var(--dx),var(--dy)) scale(0);opacity:0}}@keyframes ui-star-press{40%{transform:scale(.96)}100%{transform:scale(1)}}
@media(prefers-reduced-motion:reduce){.ui-btn-05 *,.ui-btn-05 *::before,.ui-btn-05 *::after{animation:none!important;transition:none!important}}.ui-btn-05 button:not(:disabled):hover{filter:brightness(1.08)}.ui-btn-05 button:not(:disabled):active{transform:scale(.98)}@media(prefers-reduced-motion:reduce){.ui-btn-05 button:active{transform:none!important}}@media(prefers-reduced-motion:reduce){.ui-btn-05,.ui-btn-05::before,.ui-btn-05::after,.ui-btn-05 *,.ui-btn-05 *::before,.ui-btn-05 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
