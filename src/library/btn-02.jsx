// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function OrbitBorder({children='查看效果',onClick = undefined,disabled=false,className = ''} = {}) {

  return <div className={`ui-btn-02 ${className}`}>
    <button type="button" className="orbit" disabled={disabled} onClick={onClick}><span>{children}</span></button>
    <style>{`.ui-btn-02{position:relative;display:grid;place-items:center;width:100%;height:100%;font-family:ui-sans-serif,system-ui,sans-serif;color:inherit;box-sizing:border-box} .ui-btn-02 *{box-sizing:border-box} .ui-btn-02 button,.ui-btn-02 input{font:inherit} .ui-btn-02 button{cursor:pointer} .ui-btn-02 button:disabled{opacity:.45;cursor:not-allowed} .ui-btn-02 :focus-visible{outline:2px solid #E86AFD;outline-offset:5px}
@property --ui-orbit-angle{syntax:'<angle>';initial-value:0deg;inherits:false}.ui-btn-02 .orbit{--ui-orbit-angle:0deg;position:relative;height:48px;padding:0 26px;border:0;border-radius:12px;background:rgba(42,20,80,.7);color:white;isolation:isolate}.ui-btn-02 .orbit::before{content:'';position:absolute;inset:-1.5px;padding:1.5px;border-radius:14px;background:conic-gradient(from var(--ui-orbit-angle),transparent 60%,#5A1FFB 74%,#E86AFD 86%,#FCAEFB 93%,transparent 100%);mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);mask-composite:exclude;animation:ui-orbit 3s linear infinite}.ui-btn-02 .orbit:not(:disabled):hover::before{animation-duration:1.6s;filter:brightness(1.2)}@keyframes ui-orbit{to{--ui-orbit-angle:360deg}}
@media(prefers-reduced-motion:reduce){.ui-btn-02 *,.ui-btn-02 *::before,.ui-btn-02 *::after{animation:none!important;transition:none!important}}.ui-btn-02 .orbit:focus-visible::before{filter:brightness(1.2)}.ui-btn-02 .orbit:not(:disabled):active{transform:scale(.98)}.ui-btn-02 .orbit:disabled::before{animation:none;filter:none}@media(prefers-reduced-motion:reduce){.ui-btn-02 .orbit:active{transform:none!important}}@media(prefers-reduced-motion:reduce){.ui-btn-02,.ui-btn-02::before,.ui-btn-02::after,.ui-btn-02 *,.ui-btn-02 *::before,.ui-btn-02 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
