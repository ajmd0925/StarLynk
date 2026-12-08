// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function TicketStub({ children = '领取入场券', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-20" style={{ '--ink': dark ? '#f6ecff' : '#38204f', '--surface': dark ? '#39234f' : '#fffaff' }}>
    <div className="ticket"><button type="button" disabled={disabled} onClick={onClick}>
      <span className="main"><small aria-hidden="true">灵感通行</small><span>{children}</span></span><span className="stub" aria-hidden="true"><span>↗</span><small>入场</small></span>
    </button></div>
    <style>{`
.ui-btn-20{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-btn-20 *,.ui-btn-20 *::before,.ui-btn-20 *::after{box-sizing:border-box}
.ui-btn-20 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:48px;max-width:100%;padding:0 24px;border:0;font:inherit;font-size:14px;font-weight:600;line-height:1.4;cursor:pointer;-webkit-tap-highlight-color:transparent}
.ui-btn-20 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-20 button:focus-visible{outline:2px solid #b766ef;outline-offset:5px}
.ui-btn-20 svg{flex-shrink:0}

.ui-btn-20 .ticket{max-width:100%;padding:12px}
.ui-btn-20 button{padding:0;gap:0;border-radius:8px;min-height:60px;background:transparent;color:#4f3169;filter:drop-shadow(0 3px 0 #4f316918)}
.ui-btn-20 .main{display:grid;gap:3px;text-align:left;padding:10px 23px;background:#ead9fa;border-radius:8px 0 0 8px;min-height:60px}
.ui-btn-20 small{font-size:9px;letter-spacing:.15em;font-weight:400;opacity:.7}
.ui-btn-20 .stub{align-self:stretch;display:grid;justify-items:center;align-content:center;gap:2px;width:49px;border-left:1px dashed #ae8ac3;background:#d5b3eb;border-radius:0 8px 8px 0;transform-origin:left center;transition:transform .3s,background .3s;mask:radial-gradient(circle 5px at 0 0,transparent 98%,#000) top,radial-gradient(circle 5px at 0 100%,transparent 98%,#000) bottom;mask-size:100% 51%;mask-repeat:no-repeat}
.ui-btn-20 .stub>span{font-size:20px;line-height:1}
.ui-btn-20 button:is(:hover,:focus-visible):enabled .stub{transform:rotate(9deg);background:#c89dde}
.ui-btn-20 button:active:enabled .stub{transform:rotate(14deg)}

.ui-btn-20 .main{min-width:0;overflow-wrap:anywhere} .ui-btn-20 .stub{flex:none} .ui-btn-20 button{align-items:stretch} .ui-btn-20 .ticket{padding:8px;min-width:0}
.ui-btn-20 button{overflow-wrap:anywhere} .ui-btn-20 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-20 *,.ui-btn-20 *::before,.ui-btn-20 *::after{animation:none!important;transition:none!important}
  .ui-btn-20 button,.ui-btn-20 button *,.ui-btn-20 button::before,.ui-btn-20 button::after{transform:none!important}
  
}
@media(prefers-reduced-motion:reduce){.ui-btn-20,.ui-btn-20::before,.ui-btn-20::after,.ui-btn-20 *,.ui-btn-20 *::before,.ui-btn-20 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
