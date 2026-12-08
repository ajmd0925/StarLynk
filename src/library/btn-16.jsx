// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function WindowLights({ children = '点亮视野', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-16" style={{ '--ink': dark ? '#f6ecff' : '#38204f', '--surface': dark ? '#39234f' : '#fffaff' }}>
    <button type="button" disabled={disabled} onClick={onClick}>
      <span className="windows" aria-hidden="true">{[0,1,2,3].map(i => <i key={i} style={{ '--order': i }} />)}</span><span>{children}</span>
    </button>
    <style>{`
.ui-btn-16{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-btn-16 *,.ui-btn-16 *::before,.ui-btn-16 *::after{box-sizing:border-box}
.ui-btn-16 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:48px;max-width:100%;padding:0 24px;border:0;font:inherit;font-size:14px;font-weight:600;line-height:1.4;cursor:pointer;-webkit-tap-highlight-color:transparent}
.ui-btn-16 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-16 button:focus-visible{outline:2px solid #b766ef;outline-offset:5px}
.ui-btn-16 svg{flex-shrink:0}

.ui-btn-16 button{border:1px solid #786493;border-radius:10px;background:#30233f;color:#f4eaff}
.ui-btn-16 .windows{width:19px;height:19px;display:grid;grid-template-columns:repeat(2,1fr);gap:3px;transform:rotate(-6deg);transition:transform .3s}
.ui-btn-16 .windows i{border-radius:2px;background:#6f577f;box-shadow:inset 0 0 0 1px #d0b0e122;transition:background .2s,box-shadow .2s;transition-delay:calc(var(--order)*45ms)}
.ui-btn-16 button:is(:hover,:focus-visible):enabled .windows{transform:rotate(0)}
.ui-btn-16 button:is(:hover,:focus-visible):enabled i{background:#eed0ff;box-shadow:0 0 8px #e8b8ff44}
.ui-btn-16 button:active:enabled i{background:#c890ee}

.ui-btn-16 .windows{flex:none} .ui-btn-16 button{transition:border-color .2s,box-shadow .2s} .ui-btn-16 button:is(:hover,:focus-visible):enabled{border-color:#c890ee;box-shadow:0 4px 16px #30233f28}
.ui-btn-16 button{overflow-wrap:anywhere} .ui-btn-16 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-16 *,.ui-btn-16 *::before,.ui-btn-16 *::after{animation:none!important;transition:none!important}
  .ui-btn-16 button,.ui-btn-16 button *,.ui-btn-16 button::before,.ui-btn-16 button::after{transform:none!important}
  
}
@media(prefers-reduced-motion:reduce){.ui-btn-16,.ui-btn-16::before,.ui-btn-16::after,.ui-btn-16 *,.ui-btn-16 *::before,.ui-btn-16 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
