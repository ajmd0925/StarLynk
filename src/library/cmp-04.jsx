// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState } from 'react';

export default function StepGuide({current = undefined,onChange = undefined,steps=['浏览','预览','复制','使用'],className = ''} = {}) {
  const [internal,setInternal]=useState(1);const actual=Math.max(0,Math.min(steps.length-1,current??internal));
  return <div className={`ui-cmp-04 ${className}`}>
    <div className="steps" aria-label="使用步骤">{steps.map((step,i)=><button type="button" key={step} className={`${i<actual?"done":""} ${i===actual?"current":""}`} aria-current={i===actual?"step":undefined} onClick={()=>{setInternal(i);onChange?.(i);}}><span>{i<actual?"✓":i+1}</span><small>{step}</small></button>)}</div>
    <style>{`.ui-cmp-04{position:relative;display:grid;place-items:center;width:100%;height:100%;font-family:ui-sans-serif,system-ui,sans-serif;color:inherit;box-sizing:border-box} .ui-cmp-04 *{box-sizing:border-box} .ui-cmp-04 button,.ui-cmp-04 input{font:inherit} .ui-cmp-04 button{cursor:pointer} .ui-cmp-04 button:disabled{opacity:.45;cursor:not-allowed} .ui-cmp-04 :focus-visible{outline:2px solid #E86AFD;outline-offset:5px}
.ui-cmp-04 .steps{display:flex;width:min(350px,90%)}.ui-cmp-04 button{position:relative;flex:1;border:0;background:none;color:#b2a0c5;display:flex;flex-direction:column;gap:10px;align-items:center;padding:0}.ui-cmp-04 button:not(:last-child)::after{content:'';position:absolute;top:15px;left:calc(50% + 20px);width:calc(100% - 40px);height:1px;background:#C481FB44}.ui-cmp-04 button.done::after{background:#A54BF8}.ui-cmp-04 button>span{display:grid;place-items:center;width:32px;height:32px;border:1px solid #C481FB66;border-radius:50%;font-size:11px}.ui-cmp-04 .done>span{background:#5A1FFB;color:white;border-color:#5A1FFB}.ui-cmp-04 .current>span{border-color:#E86AFD;color:#A54BF8;animation:ui-step-breathe 3s ease-in-out infinite}.ui-cmp-04 small{font-size:11px}.ui-cmp-04 .current small,.ui-cmp-04 .done small{color:#A54BF8}@keyframes ui-step-breathe{50%{box-shadow:0 0 0 5px #E86AFD1a}}
@media(prefers-reduced-motion:reduce){.ui-cmp-04 *,.ui-cmp-04 *::before,.ui-cmp-04 *::after{animation:none!important;transition:none!important}}@media(prefers-reduced-motion:reduce){.ui-cmp-04,.ui-cmp-04::before,.ui-cmp-04::after,.ui-cmp-04 *,.ui-cmp-04 *::before,.ui-cmp-04 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
