// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState, useEffect } from 'react';

export default function SettledNumber({value=300,suffix='个组件',duration=800,replay=0,dark=true,className = ''} = {}) {
  const [number,setNumber]=useState(()=>typeof matchMedia !== 'undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches?value:0);
  const [settled,setSettled]=useState(()=>typeof matchMedia !== 'undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(()=>{
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    let frame;
    function play() {
      cancelAnimationFrame(frame);
      if (reducedMotion.matches) {
        setNumber(value);
        setSettled(true);
        return;
      }
      setNumber(0);
      setSettled(false);
      const start = performance.now();
      function tick(now) {
        const p = Math.min((now-start)/Math.max(1,duration),1);
        setNumber(Math.round(value*(1-Math.pow(1-p,3))));
        if (p<1) frame=requestAnimationFrame(tick);
        else setSettled(true);
      }
      frame=requestAnimationFrame(tick);
    }
    play();
    reducedMotion.addEventListener('change',play);
    return ()=>{
      cancelAnimationFrame(frame);
      reducedMotion.removeEventListener('change',play);
    };
  },[value,duration,replay]);
  return <div className={`ui-txt-04 ${className}`}>
    <div className="count" role="img" aria-label={`${value}${suffix}`} style={{color:dark?"white":"#48256d"}}><strong aria-hidden="true" className={settled?"settled":"counting"}>{number}</strong><span aria-hidden="true">{suffix}</span></div>
    <style>{`.ui-txt-04{position:relative;display:grid;place-items:center;width:100%;height:100%;font-family:ui-sans-serif,system-ui,sans-serif;color:inherit;box-sizing:border-box} .ui-txt-04 *{box-sizing:border-box} .ui-txt-04 button,.ui-txt-04 input{font:inherit} .ui-txt-04 button{cursor:pointer} .ui-txt-04 button:disabled{opacity:.45;cursor:not-allowed} .ui-txt-04 :focus-visible{outline:2px solid #E86AFD;outline-offset:5px}
.ui-txt-04 .count{display:flex;flex-wrap:wrap;justify-content:center;align-items:baseline;gap:10px;max-width:100%;padding:16px;color:white}.ui-txt-04 strong{font-variant-numeric:tabular-nums;font-size:clamp(48px,12vw,80px);line-height:1.1;letter-spacing:-.06em}.ui-txt-04 .counting{filter:blur(1px)}.ui-txt-04 .settled{animation:ui-settle .2s ease-out}.ui-txt-04 .count span{font-size:14px;overflow-wrap:anywhere;color:inherit;opacity:.55}@keyframes ui-settle{50%{transform:scale(1.04)}}
@media(prefers-reduced-motion:reduce){.ui-txt-04 *,.ui-txt-04 *::before,.ui-txt-04 *::after{animation:none!important;transition:none!important}.ui-txt-04 .counting{filter:none}}@media(prefers-reduced-motion:reduce){.ui-txt-04,.ui-txt-04::before,.ui-txt-04::after,.ui-txt-04 *,.ui-txt-04 *::before,.ui-txt-04 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
