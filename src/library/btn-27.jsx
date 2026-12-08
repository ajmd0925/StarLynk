// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function LinkedLoops({ children = '连接灵感', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-27 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} onClick={onClick}>
      <span className="sl-links" aria-hidden="true"><i data-motion=""/><i data-motion=""/></span><span>{children}</span>
    </button>
    
    <style>{`
.ui-btn-27 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-27 *,.ui-btn-27 *::before,.ui-btn-27 *::after{box-sizing:border-box}
.ui-btn-27 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-27 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-27 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-27 svg{flex-shrink:0;overflow:visible}
.ui-btn-27 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-27 button{border:1px solid color-mix(in srgb,var(--sl-accent) 35%,transparent);border-radius:8px}
.ui-btn-27 .sl-links{position:relative;display:block;width:36px;height:24px}
.ui-btn-27 .sl-links i{position:absolute;top:4px;width:22px;height:15px;border:2px solid var(--sl-accent);border-radius:9px;transition:transform .35s,background .35s}
.ui-btn-27 .sl-links i:first-child{left:0;transform:rotate(-35deg) translateX(-3px)}
.ui-btn-27 .sl-links i:last-child{right:0;transform:rotate(-35deg) translateX(3px);border-color:color-mix(in srgb,var(--sl-light) 60%,var(--sl-deep))}
.ui-btn-27 button:is(:hover,:focus-visible):enabled i:first-child{transform:rotate(-35deg) translateX(3px)}
.ui-btn-27 button:is(:hover,:focus-visible):enabled i:last-child{transform:rotate(-35deg) translateX(-3px);background:color-mix(in srgb,var(--sl-accent) 12%,transparent)}
.ui-btn-27 button:active:enabled{border-color:var(--sl-accent)}

.ui-btn-27 .sl-links{flex:none} .ui-btn-27 button{transition:background .25s} .ui-btn-27 button:is(:hover,:focus-visible):enabled{background:color-mix(in srgb,var(--sl-light) 18%,var(--sl-paper))}
.ui-btn-27 button{overflow-wrap:anywhere} .ui-btn-27 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-27,.ui-btn-27::before,.ui-btn-27::after,.ui-btn-27 *,.ui-btn-27 *::before,.ui-btn-27 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-27 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-27,.ui-btn-27::before,.ui-btn-27::after,.ui-btn-27 *,.ui-btn-27 *::before,.ui-btn-27 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
