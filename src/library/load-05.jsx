// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState, useEffect } from 'react';

export default function RibbonProgress({value = undefined,className = '',label='加载中'} = {}) {
  const [demo,setDemo]=useState(0);const progress=Number.isFinite(value??demo)?Math.max(0,Math.min(100,value??demo)):0;
  useEffect(()=>{
    if(value!==undefined)return;
    const media=matchMedia('(prefers-reduced-motion: reduce)');let frame;
    function play(){cancelAnimationFrame(frame);if(media.matches){setDemo(65);return;}const start=performance.now();function tick(now){setDemo(Math.min(100,((now-start)%3400)/3000*100));frame=requestAnimationFrame(tick);}frame=requestAnimationFrame(tick);}
    play();media.addEventListener('change',play);
    return()=>{cancelAnimationFrame(frame);media.removeEventListener('change',play);};
  },[value]);
  return <div className={`ui-load-05 ${className}`}>
    <div className="ribbon"><div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)} className="track"><div className="fill" style={{width:`${progress}%`}}><i/></div></div><span>{Math.round(progress)}%</span></div>
    <style>{`.ui-load-05{position:relative;display:grid;place-items:center;width:100%;height:100%;font-family:ui-sans-serif,system-ui,sans-serif;color:inherit;box-sizing:border-box} .ui-load-05 *{box-sizing:border-box} .ui-load-05 button,.ui-load-05 input{font:inherit} .ui-load-05 button{cursor:pointer} .ui-load-05 button:disabled{opacity:.45;cursor:not-allowed} .ui-load-05 :focus-visible{outline:2px solid #E86AFD;outline-offset:5px}
.ui-load-05 .ribbon{width:min(300px,80%)}.ui-load-05 .track{height:7px;border-radius:99px;background:#C481FB30;overflow:hidden}.ui-load-05 .fill{height:100%;border-radius:inherit;position:relative;background:linear-gradient(90deg,#FCAEFB,#5A1FFB)}.ui-load-05 .fill i{position:absolute;width:7px;height:7px;right:0;background:#e5c8ff;border-radius:50%;box-shadow:0 0 8px #E86AFD}.ui-load-05 .ribbon>span{display:block;font-size:12px;text-align:right;margin-top:12px;opacity:.65;font-variant-numeric:tabular-nums}
@media(prefers-reduced-motion:reduce){.ui-load-05 *,.ui-load-05 *::before,.ui-load-05 *::after{animation:none!important;transition:none!important}}@media(prefers-reduced-motion:reduce){.ui-load-05,.ui-load-05::before,.ui-load-05::after,.ui-load-05 *,.ui-load-05 *::before,.ui-load-05 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
