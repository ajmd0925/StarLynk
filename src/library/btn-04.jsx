// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function LiquidButton({children='加入收藏',onClick = undefined,disabled=false,dark=false,className = ''} = {}) {

  return <div className={`ui-btn-04 ${className}`}>
    <button type="button" className="liquid" style={{"--foreground":dark?"#eedcff":"#2A1450"}} onClick={onClick} disabled={disabled}><span>{children}</span></button>
    <style>{`.ui-btn-04{position:relative;display:grid;place-items:center;width:100%;height:100%;font-family:ui-sans-serif,system-ui,sans-serif;color:inherit;box-sizing:border-box} .ui-btn-04 *{box-sizing:border-box} .ui-btn-04 button,.ui-btn-04 input{font:inherit} .ui-btn-04 button{cursor:pointer} .ui-btn-04 button:disabled{opacity:.45;cursor:not-allowed} .ui-btn-04 :focus-visible{outline:2px solid #E86AFD;outline-offset:5px}
.ui-btn-04 .liquid{position:relative;isolation:isolate;overflow:hidden;height:44px;border-radius:99px;padding:0 26px;border:1px solid #C481FB;background:transparent;color:var(--foreground);transition:color .3s,transform .15s}.ui-btn-04 .liquid::before{content:'';position:absolute;z-index:-1;left:-20%;width:140%;height:170%;top:110%;border-radius:45% 55% 0 0;background:linear-gradient(130deg,#E86AFD,#5A1FFB);transform:translateY(0);transition:transform .4s cubic-bezier(.22,1,.36,1)}.ui-btn-04 .liquid:not(:disabled):hover,.ui-btn-04 .liquid:focus-visible{color:#fff}.ui-btn-04 .liquid:not(:disabled):hover::before,.ui-btn-04 .liquid:focus-visible::before{transform:translateY(-79.5%)}.ui-btn-04 .liquid:not(:disabled):active{transform:scale(.97)}
@media(prefers-reduced-motion:reduce){.ui-btn-04 *,.ui-btn-04 *::before,.ui-btn-04 *::after{animation:none!important;transition:none!important}}@media(prefers-reduced-motion:reduce){.ui-btn-04 .liquid:active{transform:none!important}.ui-btn-04 .liquid::before{display:none}.ui-btn-04 .liquid:not(:disabled):hover,.ui-btn-04 .liquid:focus-visible{background:linear-gradient(130deg,#E86AFD,#5A1FFB)}}@media(prefers-reduced-motion:reduce){.ui-btn-04,.ui-btn-04::before,.ui-btn-04::after,.ui-btn-04 *,.ui-btn-04 *::before,.ui-btn-04 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
