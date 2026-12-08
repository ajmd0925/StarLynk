// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState, useEffect } from 'react';

export default function RotatingWords({prefix='在这里，你可以复制',words=['提示词','源码','动效'],interval=2200,paused=false,dark=true,className = ''} = {}) {
  const [index,setIndex]=useState(0);
  useEffect(()=>{
    const media=matchMedia('(prefers-reduced-motion: reduce)');let timer;
    function sync(){clearInterval(timer);setIndex(0);if(!media.matches&&!paused&&words.length>1)timer=setInterval(()=>setIndex(v=>(v+1)%words.length),Math.max(400,interval));}
    sync();media.addEventListener('change',sync);
    return()=>{clearInterval(timer);media.removeEventListener('change',sync);};
  },[words.join("\u0000"),interval,paused]);
  return <div className={`ui-txt-05 ${className}`}>
    <h2 aria-label={`${prefix} ${words.join("、")}`} style={{color:dark?"white":"#48256d"}}><span>{prefix}</span><span aria-hidden="true" className="word-window" style={{width:`${Math.max(1,...words.map(word=>Array.from(word).length))+.2}em`}}>{words.map((word,i)=><b key={`${word}-${i}`} className={i===index?"current":i===(index-1+words.length)%words.length?"previous":""}>{word}</b>)}</span></h2>
    <style>{`.ui-txt-05{position:relative;display:grid;place-items:center;width:100%;height:100%;font-family:ui-sans-serif,system-ui,sans-serif;color:inherit;box-sizing:border-box} .ui-txt-05 *{box-sizing:border-box} .ui-txt-05 button,.ui-txt-05 input{font:inherit} .ui-txt-05 button{cursor:pointer} .ui-txt-05 button:disabled{opacity:.45;cursor:not-allowed} .ui-txt-05 :focus-visible{outline:2px solid #E86AFD;outline-offset:5px}
.ui-txt-05 h2{display:flex;flex-wrap:wrap;justify-content:center;gap:.3em;font-size:clamp(19px,2.8vw,32px);font-weight:600;color:white;margin:0;max-width:100%;padding:16px;text-align:center;overflow-wrap:anywhere}.ui-txt-05 .word-window{position:relative;display:inline-block;max-width:100%;width:3.2em;height:1.5em;overflow:hidden}.ui-txt-05 b{position:absolute;inset:0;white-space:nowrap;opacity:0;transform:translateY(100%);background:linear-gradient(90deg,#FCAEFB,#E86AFD,#5A1FFB);background-clip:text;color:transparent;transition:transform .4s,opacity .4s}.ui-txt-05 b.current{opacity:1;transform:translateY(0)}.ui-txt-05 b.previous{transform:translateY(-100%)}
@media(prefers-reduced-motion:reduce){.ui-txt-05 *,.ui-txt-05 *::before,.ui-txt-05 *::after{animation:none!important;transition:none!important}}@media(prefers-reduced-motion:reduce){.ui-txt-05,.ui-txt-05::before,.ui-txt-05::after,.ui-txt-05 *,.ui-txt-05 *::before,.ui-txt-05 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
