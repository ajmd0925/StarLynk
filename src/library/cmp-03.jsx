// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState, useRef } from 'react';

export default function SegmentedControl({value = undefined,defaultValue='预览',onChange = undefined,options=['预览','提示词','源码'],label='内容类型',className = ''} = {}) {
  const [internal,setInternal]=useState(defaultValue),refs=useRef([]);
  const isControlled=value !== undefined,candidate=isControlled?value:internal;
  const index=Math.max(0,options.indexOf(candidate));
  function choose(i,focus=false){if(!options.length)return;if(!isControlled)setInternal(options[i]);onChange?.(options[i]);if(focus)refs.current[i]?.focus();}
  return <div className={`ui-cmp-03 ${className}`}>
    <div className="segmented" role="radiogroup" aria-label={label}>{options.length>0&&<i aria-hidden="true" style={{width:`calc((100% - 8px) / ${options.length})`,transform:`translateX(${index*100}%)`}}/>}{options.map((item,i)=><button type="button" key={`${item}-${i}`} ref={el=>refs.current[i]=el} role="radio" aria-checked={index===i} tabIndex={index===i?0:-1} onClick={()=>choose(i)} onKeyDown={e=>{if(e.key==="Home"||e.key==="End"){e.preventDefault();choose(e.key==="Home"?0:options.length-1,true);}if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();choose((i+(e.key==="ArrowRight"?1:-1)+options.length)%options.length,true);}}} className={index===i?"selected":""}>{item}</button>)}</div>
    <style>{`.ui-cmp-03{position:relative;display:grid;place-items:center;width:100%;height:100%;font-family:ui-sans-serif,system-ui,sans-serif;color:inherit;box-sizing:border-box} .ui-cmp-03 *{box-sizing:border-box} .ui-cmp-03 button,.ui-cmp-03 input{font:inherit} .ui-cmp-03 button{cursor:pointer} .ui-cmp-03 button:disabled{opacity:.45;cursor:not-allowed} .ui-cmp-03 :focus-visible{outline:2px solid #E86AFD;outline-offset:5px}
.ui-cmp-03 .segmented{display:flex;position:relative;width:min(300px,85%);padding:4px;background:#dfd3ef;border-radius:12px}.ui-cmp-03 .segmented>i{position:absolute;top:4px;bottom:4px;left:4px;border-radius:9px;background:#fff;box-shadow:0 2px 5px #430fc90c;transition:transform .2s}.ui-cmp-03 button{position:relative;z-index:1;flex:1;min-width:0;border:0;background:none;color:#927aa8;font-size:13px;padding:11px 0;transition:color .2s}.ui-cmp-03 button.selected{color:#2A1450}
@media(prefers-reduced-motion:reduce){.ui-cmp-03 *,.ui-cmp-03 *::before,.ui-cmp-03 *::after{animation:none!important;transition:none!important}}@media(prefers-reduced-motion:reduce){.ui-cmp-03,.ui-cmp-03::before,.ui-cmp-03::after,.ui-cmp-03 *,.ui-cmp-03 *::before,.ui-cmp-03 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
