// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function FloatingBridge({ children = '踏上云阶', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-34 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} onClick={onClick}>
      <i className="sl-slab sl-slab-a" data-motion="" aria-hidden="true"/><i className="sl-slab sl-slab-b" data-motion="" aria-hidden="true"/><span>{children}</span><span aria-hidden="true">⌁</span>
    </button>
    
    <style>{`
.ui-btn-34 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-34 *,.ui-btn-34 *::before,.ui-btn-34 *::after{box-sizing:border-box}
.ui-btn-34 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-34 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-34 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-34 svg{flex-shrink:0;overflow:visible}
.ui-btn-34 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-34 button{isolation:isolate;border-radius:10px;background:var(--sl-paper);border-color:color-mix(in srgb,var(--sl-accent) 35%,transparent)}
.ui-btn-34 .sl-slab{position:absolute;inset:0;z-index:-2;border-radius:10px;border:1px solid var(--sl-accent);background:color-mix(in srgb,var(--sl-light) 55%,var(--sl-paper));transition:transform .35s}
.ui-btn-34 .sl-slab-a{transform:translate(4px,5px)}
.ui-btn-34 .sl-slab-b{z-index:-3;transform:translate(-4px,10px);background:var(--sl-accent)}
.ui-btn-34 button::before{content:'';position:absolute;inset:0;z-index:-1;border-radius:inherit;background:var(--sl-paper)}
.ui-btn-34 button:is(:hover,:focus-visible):enabled .sl-slab-a{transform:translate(13px,5px)}
.ui-btn-34 button:is(:hover,:focus-visible):enabled .sl-slab-b{transform:translate(-13px,10px)}
.ui-btn-34 button:active:enabled{border-color:var(--sl-deep)}

.ui-btn-34 button{box-shadow:0 1px 0 #ffffff25 inset} .ui-btn-34 button>span:last-child{color:var(--sl-accent)} .ui-btn-34 .sl-slab{pointer-events:none}
.ui-btn-34 button{overflow-wrap:anywhere} .ui-btn-34 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-34,.ui-btn-34::before,.ui-btn-34::after,.ui-btn-34 *,.ui-btn-34 *::before,.ui-btn-34 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-34 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-34,.ui-btn-34::before,.ui-btn-34::after,.ui-btn-34 *,.ui-btn-34 *::before,.ui-btn-34 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
