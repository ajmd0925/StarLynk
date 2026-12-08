// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function DrawnFrame({ children = '勾勒灵感', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-06" style={{ '--ink': dark ? '#f6ecff' : '#38204f', '--surface': dark ? '#39234f' : '#fffaff' }}>
    <button type="button" disabled={disabled} onClick={onClick}>
      <svg className="frame" viewBox="0 0 180 48" preserveAspectRatio="none" aria-hidden="true"><rect x="1" y="1" width="178" height="46" rx="12" pathLength="1" /></svg>
      <span>{children}</span><span className="point" aria-hidden="true" />
    </button>
    <style>{`
.ui-btn-06{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-btn-06 *,.ui-btn-06 *::before,.ui-btn-06 *::after{box-sizing:border-box}
.ui-btn-06 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:48px;max-width:100%;padding:0 24px;border:0;font:inherit;font-size:14px;font-weight:600;line-height:1.4;cursor:pointer;-webkit-tap-highlight-color:transparent}
.ui-btn-06 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-06 button:focus-visible{outline:2px solid #b766ef;outline-offset:5px}
.ui-btn-06 svg{flex-shrink:0}

.ui-btn-06 button{border-radius:12px;color:var(--ink);background:var(--surface);box-shadow:inset 0 0 0 1px #b78ac53b}
.ui-btn-06 .frame{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.ui-btn-06 rect{fill:none;stroke:#a54bf8;stroke-width:1.5;vector-effect:non-scaling-stroke;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .55s cubic-bezier(.2,.7,.2,1)}
.ui-btn-06 .point{width:5px;height:5px;border-radius:50%;background:#b78ac5;transition:background .2s}
.ui-btn-06 button:is(:hover,:focus-visible):enabled rect{stroke-dashoffset:0}
.ui-btn-06 button:is(:hover,:focus-visible):enabled .point{background:#a54bf8}
.ui-btn-06 button:active:enabled{background:#a54bf817}

.ui-btn-06 button{transition:background .18s,box-shadow .18s} .ui-btn-06 button:is(:hover,:focus-visible):enabled{box-shadow:inset 0 0 0 1px #a54bf850,0 4px 14px #5a1ffb12} .ui-btn-06 .point{flex:none}
.ui-btn-06 button{overflow-wrap:anywhere} .ui-btn-06 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-06 *,.ui-btn-06 *::before,.ui-btn-06 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-06 button,.ui-btn-06 button *,.ui-btn-06 button::before,.ui-btn-06 button::after{transform:none!important}
  
}
@media(prefers-reduced-motion:reduce){.ui-btn-06,.ui-btn-06::before,.ui-btn-06::after,.ui-btn-06 *,.ui-btn-06 *::before,.ui-btn-06 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
