// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function WovenSlide({ children = '织入新灵感', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-50 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} onClick={onClick}>
      <span className="sl-weave" aria-hidden="true"/><span>{children}</span><span className="sl-seam" aria-hidden="true"/>
    </button>
    
    <style>{`
.ui-btn-50 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-50 *,.ui-btn-50 *::before,.ui-btn-50 *::after{box-sizing:border-box}
.ui-btn-50 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-50 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-50 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-50 svg{flex-shrink:0;overflow:visible}
.ui-btn-50 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-50 button{isolation:isolate;overflow:hidden;border-radius:6px;background:var(--sl-deep);color:white;border-color:color-mix(in srgb,var(--sl-light) 40%,transparent)}
.ui-btn-50 button::before,.ui-btn-50 .sl-weave{content:'';position:absolute;inset:0;z-index:-1;opacity:.13;background:repeating-linear-gradient(45deg,transparent 0 5px,var(--sl-light) 5px 6px,transparent 6px 9px)}
.ui-btn-50 .sl-weave{background:repeating-linear-gradient(-45deg,transparent 0 5px,var(--sl-light) 5px 6px,transparent 6px 9px);background-position:0 0;transition:background-position .6s,opacity .4s}
.ui-btn-50 button:is(:hover,:focus-visible):enabled .sl-weave{background-position:18px 0;opacity:.35}
.ui-btn-50 .sl-seam{display:block;width:16px;height:23px;border-right:1px dashed var(--sl-light);border-left:1px dashed var(--sl-light);opacity:.7}
.ui-btn-50 button:active:enabled{box-shadow:inset 0 2px 7px #0004}

.ui-btn-50 .sl-weave{inset:0 -18px;transition:transform .6s,opacity .4s} .ui-btn-50 button:is(:hover,:focus-visible):enabled .sl-weave{background-position:0 0;transform:translateX(18px)} .ui-btn-50 .sl-seam{flex:none}
.ui-btn-50 button{overflow-wrap:anywhere} .ui-btn-50 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-50,.ui-btn-50::before,.ui-btn-50::after,.ui-btn-50 *,.ui-btn-50 *::before,.ui-btn-50 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-50 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-50,.ui-btn-50::before,.ui-btn-50::after,.ui-btn-50 *,.ui-btn-50 *::before,.ui-btn-50 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
