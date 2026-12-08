// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function DoubleRelay({ children = '继续探索', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-33 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} onClick={onClick}>
      <span>{children}</span><span aria-hidden="true">↠</span>
    </button>
    
    <style>{`
.ui-btn-33 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-33 *,.ui-btn-33 *::before,.ui-btn-33 *::after{box-sizing:border-box}
.ui-btn-33 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-33 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-33 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-33 svg{flex-shrink:0;overflow:visible}
.ui-btn-33 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-33 button{background:transparent;border-radius:0;padding:0 8px;gap:34px}
.ui-btn-33 button::before,.ui-btn-33 button::after{content:'';position:absolute;height:1px;background:var(--sl-accent);width:75%;transform:scaleX(0);transform-origin:left;transition:transform .35s ease}
.ui-btn-33 button::before{left:0;bottom:5px}
.ui-btn-33 button::after{right:0;bottom:0;width:45%;transform-origin:right;background:color-mix(in srgb,var(--sl-light) 55%,var(--sl-deep));transition-delay:.07s}
.ui-btn-33 button:is(:hover,:focus-visible):enabled::before{transform:scaleX(1)}
.ui-btn-33 button:is(:hover,:focus-visible):enabled::after{transform:scaleX(1)}
.ui-btn-33 button:active:enabled{color:var(--sl-accent)}

.ui-btn-33 button{overflow-wrap:anywhere} .ui-btn-33 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-33,.ui-btn-33::before,.ui-btn-33::after,.ui-btn-33 *,.ui-btn-33 *::before,.ui-btn-33 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-33 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-33,.ui-btn-33::before,.ui-btn-33::after,.ui-btn-33 *,.ui-btn-33 *::before,.ui-btn-33 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
