// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function DiagonalPass({ children = '向灵感出发', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-21 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} onClick={onClick}>
      <span>{children}</span><span aria-hidden="true">↗</span>
    </button>
    
    <style>{`
.ui-btn-21 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-21 *,.ui-btn-21 *::before,.ui-btn-21 *::after{box-sizing:border-box}
.ui-btn-21 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-21 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-21 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-21 svg{flex-shrink:0;overflow:visible}
.ui-btn-21 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-21 button{isolation:isolate;overflow:hidden;border-radius:3px 15px 3px 15px;background:var(--sl-deep);color:white;gap:24px}
.ui-btn-21 button::before{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(115deg,color-mix(in srgb,var(--sl-accent) 45%,var(--sl-deep)),var(--sl-deep));clip-path:polygon(0 0,0 0,0 100%,0 100%);transition:clip-path .42s cubic-bezier(.2,.7,.2,1)}
.ui-btn-21 button:is(:hover,:focus-visible):enabled::before{clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}
.ui-btn-21 button:active:enabled{box-shadow:inset 0 0 0 2px var(--sl-light)}

.ui-btn-21 button::before{clip-path:polygon(-35% 0,0 0,-35% 100%,-70% 100%)} .ui-btn-21 button:is(:hover,:focus-visible):enabled::before{clip-path:polygon(0 0,135% 0,100% 100%,-35% 100%)}
.ui-btn-21 button{overflow-wrap:anywhere} .ui-btn-21 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-21,.ui-btn-21::before,.ui-btn-21::after,.ui-btn-21 *,.ui-btn-21 *::before,.ui-btn-21 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-21 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-21,.ui-btn-21::before,.ui-btn-21::after,.ui-btn-21 *,.ui-btn-21 *::before,.ui-btn-21 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
