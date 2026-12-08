// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function RailTab({ children = '沿途发现', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-11" style={{ '--ink': dark ? '#f6ecff' : '#38204f', '--surface': dark ? '#39234f' : '#fffaff' }}>
    <button type="button" disabled={disabled} onClick={onClick}><span>{children}</span><span className="rail" aria-hidden="true"><i /></span></button>
    <style>{`
.ui-btn-11{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-btn-11 *,.ui-btn-11 *::before,.ui-btn-11 *::after{box-sizing:border-box}
.ui-btn-11 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:48px;max-width:100%;padding:0 24px;border:0;font:inherit;font-size:14px;font-weight:600;line-height:1.4;cursor:pointer;-webkit-tap-highlight-color:transparent}
.ui-btn-11 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-11 button:focus-visible{outline:2px solid #b766ef;outline-offset:5px}
.ui-btn-11 svg{flex-shrink:0}

.ui-btn-11 button{border:1px solid #ad8ac35c;border-radius:9px;background:var(--surface);color:var(--ink)}
.ui-btn-11 .rail{position:relative;width:40px;height:18px;border-radius:99px;background:#a54bf818;box-shadow:inset 0 0 0 1px #a54bf82b}
.ui-btn-11 .rail::before{content:'';position:absolute;left:8px;right:8px;top:8px;border-top:1px solid #a54bf84d}
.ui-btn-11 .rail i{position:absolute;left:3px;top:3px;width:12px;height:12px;background:#9e52c7;border:3px solid #e9cffb;border-radius:50%;transition:transform .4s cubic-bezier(.2,1.4,.4,1)}
.ui-btn-11 button:is(:hover,:focus-visible):enabled .rail i{transform:translateX(22px)}
.ui-btn-11 button:active:enabled{border-color:#a54bf8}

.ui-btn-11 .rail{flex:none} .ui-btn-11 button{transition:background .2s,border-color .2s} .ui-btn-11 button:is(:hover,:focus-visible):enabled{border-color:#a54bf8;background:color-mix(in srgb,var(--surface) 94%,#c481fb)} .ui-btn-11 .rail i{box-shadow:0 1px 3px #5a1ffb30}
.ui-btn-11 button{overflow-wrap:anywhere} .ui-btn-11 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-11 *,.ui-btn-11 *::before,.ui-btn-11 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-11 button,.ui-btn-11 button *,.ui-btn-11 button::before,.ui-btn-11 button::after{transform:none!important}
  
}
@media(prefers-reduced-motion:reduce){.ui-btn-11,.ui-btn-11::before,.ui-btn-11::after,.ui-btn-11 *,.ui-btn-11 *::before,.ui-btn-11 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
