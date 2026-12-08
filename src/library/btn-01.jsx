// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function MorningPress({children='开始使用',onClick = undefined,disabled=false,className = ''} = {}) {

  return <div className={`ui-btn-01 ${className}`}>
    <button type="button" disabled={disabled} onClick={onClick} className="morning rounded-full px-6 font-medium">{children}</button>
    <style>{`.ui-btn-01{position:relative;display:grid;place-items:center;width:100%;height:100%;font-family:ui-sans-serif,system-ui,sans-serif;color:inherit;box-sizing:border-box} .ui-btn-01 *{box-sizing:border-box} .ui-btn-01 button,.ui-btn-01 input{font:inherit} .ui-btn-01 button{cursor:pointer} .ui-btn-01 button:disabled{opacity:.45;cursor:not-allowed} .ui-btn-01 :focus-visible{outline:2px solid #E86AFD;outline-offset:5px}
.ui-btn-01 .morning{height:44px;background:#fff;color:#2A1450;border:1px solid #c481fb25;box-shadow:0 0 1px #c481fb;transition:transform 180ms cubic-bezier(.2,1.5,.5,1),box-shadow 180ms}.ui-btn-01 .morning:not(:disabled):hover{transform:translateY(-2px);box-shadow:0 4px 24px #E86AFD88,0 0 12px #FCAEFB66}.ui-btn-01 .morning:not(:disabled):active{transform:translateY(0) scale(.97);box-shadow:0 2px 12px #E86AFD66}
@media(prefers-reduced-motion:reduce){.ui-btn-01 *,.ui-btn-01 *::before,.ui-btn-01 *::after{animation:none!important;transition:none!important}.ui-btn-01 .morning{transform:none!important}}.ui-btn-01 .morning:focus-visible{box-shadow:0 4px 24px #E86AFD88,0 0 12px #FCAEFB66}@media(prefers-reduced-motion:reduce){.ui-btn-01,.ui-btn-01::before,.ui-btn-01::after,.ui-btn-01 *,.ui-btn-01 *::before,.ui-btn-01 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
