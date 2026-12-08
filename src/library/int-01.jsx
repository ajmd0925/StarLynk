// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState } from 'react';

export default function MagneticToggle({checked = undefined,defaultChecked=false,onChange = undefined,disabled=false,'aria-label':label='动态效果',className = ''} = {}) {
  const [internal,setInternal]=useState(defaultChecked);
  const isControlled=checked !== undefined,active=isControlled?checked:internal;
  return <div className={`ui-int-01 ${className}`}>
    <div className="toggle-demo"><button type="button" role="switch" aria-checked={active} aria-label={label} disabled={disabled} className={`toggle ${active?"on":""}`} onClick={()=>{if(!isControlled)setInternal(!active);onChange?.(!active);}}><span aria-hidden="true"/></button><span role="status">{active?"已开启":"已关闭"}</span></div>
    <style>{`.ui-int-01{position:relative;display:grid;place-items:center;width:100%;height:100%;font-family:ui-sans-serif,system-ui,sans-serif;color:inherit;box-sizing:border-box} .ui-int-01 *{box-sizing:border-box} .ui-int-01 button,.ui-int-01 input{font:inherit} .ui-int-01 button{cursor:pointer} .ui-int-01 button:disabled{opacity:.45;cursor:not-allowed} .ui-int-01 :focus-visible{outline:2px solid #E86AFD;outline-offset:5px}
.ui-int-01 .toggle-demo{display:flex;align-items:center;gap:14px;font-size:13px}.ui-int-01 .toggle{width:52px;height:32px;border:0;padding:4px;border-radius:99px;background:#ded3ed;transition:background .28s}.ui-int-01 .toggle.on{background:linear-gradient(110deg,#E86AFD,#5A1FFB)}.ui-int-01 .toggle>span{display:block;width:24px;height:24px;background:white;border-radius:50%;box-shadow:0 2px 5px #430fc922;transform:translateX(0);transition:transform .28s cubic-bezier(.3,1.7,.5,1)}.ui-int-01 .toggle.on>span{transform:translateX(20px)}
@media(prefers-reduced-motion:reduce){.ui-int-01 *,.ui-int-01 *::before,.ui-int-01 *::after{animation:none!important;transition:none!important}}.ui-int-01 .toggle:not(:disabled):active>span{scale:.94}@media(prefers-reduced-motion:reduce){.ui-int-01 .toggle:active>span{scale:1}}@media(prefers-reduced-motion:reduce){.ui-int-01,.ui-int-01::before,.ui-int-01::after,.ui-int-01 *,.ui-int-01 *::before,.ui-int-01 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
