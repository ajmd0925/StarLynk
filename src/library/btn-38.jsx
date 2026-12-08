// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function UnfoldRoute({ children = '沿途发现', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-38 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} onClick={onClick}>
      <span>{children}</span><svg aria-hidden="true" width="40" height="24" viewBox="0 0 40 24"><path className="sl-route" pathLength="1" d="M2 18H13V6H32"/><path className="sl-head" d="m27 1 5 5-5 5"/></svg>
    </button>
    
    <style>{`
.ui-btn-38 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-38 *,.ui-btn-38 *::before,.ui-btn-38 *::after{box-sizing:border-box}
.ui-btn-38 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-38 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-38 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-38 svg{flex-shrink:0;overflow:visible}
.ui-btn-38 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-38 button{background:transparent;border:1px solid color-mix(in srgb,var(--sl-accent) 30%,transparent);border-radius:4px}
.ui-btn-38 path{fill:none;stroke:var(--sl-accent);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.ui-btn-38 .sl-route{stroke-dasharray:1;stroke-dashoffset:.82;transition:stroke-dashoffset .45s}
.ui-btn-38 .sl-head{opacity:0;transition:opacity .2s .22s}
.ui-btn-38 button:is(:hover,:focus-visible):enabled .sl-route{stroke-dashoffset:0}
.ui-btn-38 button:is(:hover,:focus-visible):enabled .sl-head{opacity:1}
.ui-btn-38 button:active:enabled{background:color-mix(in srgb,var(--sl-light) 18%,transparent)}

.ui-btn-38 button{transition:border-color .2s,background .2s} .ui-btn-38 button:is(:hover,:focus-visible):enabled{border-color:var(--sl-accent);background:color-mix(in srgb,var(--sl-light) 10%,transparent)} .ui-btn-38 svg{width:36px}
.ui-btn-38 button{overflow-wrap:anywhere} .ui-btn-38 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-38,.ui-btn-38::before,.ui-btn-38::after,.ui-btn-38 *,.ui-btn-38 *::before,.ui-btn-38 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-38 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-38,.ui-btn-38::before,.ui-btn-38::after,.ui-btn-38 *,.ui-btn-38 *::before,.ui-btn-38 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
