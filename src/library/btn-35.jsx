// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function RasterSweep({ children = '扫描好灵感', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-35 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} onClick={onClick}>
      <span aria-hidden="true" className="sl-bracket">⌜</span><span>{children}</span><span aria-hidden="true" className="sl-bracket">⌟</span>
    </button>
    
    <style>{`
.ui-btn-35 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-35 *,.ui-btn-35 *::before,.ui-btn-35 *::after{box-sizing:border-box}
.ui-btn-35 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-35 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-35 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-35 svg{flex-shrink:0;overflow:visible}
.ui-btn-35 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-35 button{isolation:isolate;overflow:hidden;background:var(--sl-deep);color:white;border-radius:5px;gap:17px}
.ui-btn-35 button::before{content:'';position:absolute;z-index:-1;inset:-10px auto -10px -45%;width:40%;background:repeating-linear-gradient(90deg,transparent 0 3px,color-mix(in srgb,var(--sl-light) 50%,transparent) 3px 4px);transform:skewX(-12deg);transition:transform .65s ease}
.ui-btn-35 button:is(:hover,:focus-visible):enabled::before{transform:translateX(400%) skewX(-12deg)}
.ui-btn-35 .sl-bracket{color:var(--sl-light);font-size:22px;font-weight:400}
.ui-btn-35 button:active:enabled{box-shadow:inset 0 0 0 1px var(--sl-light)}

.ui-btn-35 button{overflow-wrap:anywhere} .ui-btn-35 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-35,.ui-btn-35::before,.ui-btn-35::after,.ui-btn-35 *,.ui-btn-35 *::before,.ui-btn-35 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-35 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-35,.ui-btn-35::before,.ui-btn-35::after,.ui-btn-35 *,.ui-btn-35 *::before,.ui-btn-35 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
