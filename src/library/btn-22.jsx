// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function FrostLens({ children = '透过微光', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-22 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} onClick={onClick}>
      <i className="sl-lens sl-lens-a" data-motion="" aria-hidden="true"/><i className="sl-lens sl-lens-b" data-motion="" aria-hidden="true"/><span>{children}</span><span className="sl-dot" aria-hidden="true"/>
    </button>
    
    <style>{`
.ui-btn-22 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-22 *,.ui-btn-22 *::before,.ui-btn-22 *::after{box-sizing:border-box}
.ui-btn-22 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-22 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-22 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-22 svg{flex-shrink:0;overflow:visible}
.ui-btn-22 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-22 button{overflow:hidden;isolation:isolate;border:1px solid color-mix(in srgb,var(--sl-light) 65%,transparent);background:color-mix(in srgb,var(--sl-paper) 72%,transparent);backdrop-filter:blur(12px);box-shadow:inset 0 1px 0 #ffffffaa,0 9px 24px #21122f14}
.ui-btn-22 .sl-lens{position:absolute;z-index:-1;width:76px;height:80px;border-radius:50%;border:1px solid color-mix(in srgb,var(--sl-accent) 30%,transparent);background:color-mix(in srgb,var(--sl-light) 25%,transparent);transition:transform .5s ease}
.ui-btn-22 .sl-lens-a{left:10px;top:-43px;transform:rotate(25deg)}
.ui-btn-22 .sl-lens-b{right:10px;bottom:-48px;transform:rotate(-25deg)}
.ui-btn-22 .sl-dot{width:6px;height:6px;border-radius:50%;background:var(--sl-accent)}
.ui-btn-22 button:is(:hover,:focus-visible):enabled .sl-lens-a{transform:translateX(-24px) rotate(55deg)}
.ui-btn-22 button:is(:hover,:focus-visible):enabled .sl-lens-b{transform:translateX(24px) rotate(-55deg)}
.ui-btn-22 button:active:enabled{box-shadow:inset 0 2px 8px #21122f22}

.ui-btn-22 button{border-color:color-mix(in srgb,var(--sl-accent) 40%,transparent)} .ui-btn-22 .sl-dot{flex:none;box-shadow:0 0 0 3px color-mix(in srgb,var(--sl-accent) 10%,transparent)}
.ui-btn-22 button{overflow-wrap:anywhere} .ui-btn-22 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-22,.ui-btn-22::before,.ui-btn-22::after,.ui-btn-22 *,.ui-btn-22 *::before,.ui-btn-22 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-22 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-22,.ui-btn-22::before,.ui-btn-22::after,.ui-btn-22 *,.ui-btn-22 *::before,.ui-btn-22 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
