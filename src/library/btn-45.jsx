// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function PinholeLight({ children = '让微光透进来', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-45 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} onClick={onClick}>
      <span className="sl-holes" aria-hidden="true">{[0,1,2,3,4,5,6].map(i=><i key={i} style={{'--strength':1-Math.abs(i-3)*.18}}/>)}</span><span>{children}</span>
    </button>
    
    <style>{`
.ui-btn-45 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-45 *,.ui-btn-45 *::before,.ui-btn-45 *::after{box-sizing:border-box}
.ui-btn-45 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-45 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-45 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-45 svg{flex-shrink:0;overflow:visible}
.ui-btn-45 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-45 button{display:grid;justify-items:center;gap:8px;padding:13px 27px 12px;min-height:70px;background:var(--sl-deep);color:white;border-radius:13px;border-color:#ffffff20;box-shadow:inset 0 1px 0 #ffffff25}
.ui-btn-45 .sl-holes{display:flex;gap:7px}
.ui-btn-45 .sl-holes i{width:4px;height:4px;border-radius:50%;background:#ffffff25;box-shadow:inset 0 1px 1px #0008;transition:background .3s,box-shadow .3s;opacity:var(--strength)}
.ui-btn-45 button:is(:hover,:focus-visible):enabled i{background:var(--sl-light);box-shadow:0 0 7px 2px color-mix(in srgb,var(--sl-light) 50%,transparent)}
.ui-btn-45 button:active:enabled{background:color-mix(in srgb,var(--sl-accent) 15%,var(--sl-deep))}

.ui-btn-45 .sl-holes{gap:8px} .ui-btn-45 .sl-holes i{width:5px;height:5px} .ui-btn-45 button{letter-spacing:.035em} .ui-btn-45 button:focus-visible{outline-offset:6px}
.ui-btn-45 button{overflow-wrap:anywhere} .ui-btn-45 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-45,.ui-btn-45::before,.ui-btn-45::after,.ui-btn-45 *,.ui-btn-45 *::before,.ui-btn-45 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-45 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-45,.ui-btn-45::before,.ui-btn-45::after,.ui-btn-45 *,.ui-btn-45 *::before,.ui-btn-45 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
