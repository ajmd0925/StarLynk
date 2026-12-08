// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function SoftContour({ children = '留一点柔软', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-36 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} onClick={onClick}>
      <span>{children}</span><span className="sl-pebble" data-motion="" aria-hidden="true"/>
    </button>
    
    <style>{`
.ui-btn-36 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-36 *,.ui-btn-36 *::before,.ui-btn-36 *::after{box-sizing:border-box}
.ui-btn-36 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-36 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-36 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-36 svg{flex-shrink:0;overflow:visible}
.ui-btn-36 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-36 button{min-height:55px;border-radius:28px 13px 28px 13px;border:1px solid color-mix(in srgb,var(--sl-accent) 45%,transparent);background:color-mix(in srgb,var(--sl-light) 30%,var(--sl-paper));transition:border-radius .5s,background .3s}
.ui-btn-36 .sl-pebble{width:20px;height:20px;border:1px solid var(--sl-accent);border-radius:50%;transform:rotate(-25deg) scaleY(.8);transition:transform .5s}
.ui-btn-36 button:is(:hover,:focus-visible):enabled{border-radius:13px 28px 13px 28px;background:var(--sl-paper)}
.ui-btn-36 button:is(:hover,:focus-visible):enabled .sl-pebble{transform:rotate(25deg) scaleY(1)}
.ui-btn-36 button:active:enabled{border-color:var(--sl-deep)}

.ui-btn-36 button{overflow-wrap:anywhere} .ui-btn-36 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-36,.ui-btn-36::before,.ui-btn-36::after,.ui-btn-36 *,.ui-btn-36 *::before,.ui-btn-36 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-36 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-36,.ui-btn-36::before,.ui-btn-36::after,.ui-btn-36 *,.ui-btn-36 *::before,.ui-btn-36 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
