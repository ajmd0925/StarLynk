// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function BracketSpread({ children = '展开想象', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-44 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} onClick={onClick}>
      <span className="sl-brace" data-motion="" aria-hidden="true">[</span><span className="sl-words">{children}</span><span className="sl-brace" data-motion="" aria-hidden="true">]</span>
    </button>
    
    <style>{`
.ui-btn-44 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-44 *,.ui-btn-44 *::before,.ui-btn-44 *::after{box-sizing:border-box}
.ui-btn-44 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-44 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-44 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-44 svg{flex-shrink:0;overflow:visible}
.ui-btn-44 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-44 button{background:transparent;border-radius:0;padding:0 18px;gap:16px;min-width:180px}
.ui-btn-44 .sl-brace{font-family:ui-monospace,monospace;font-size:27px;line-height:1;font-weight:300;color:var(--sl-accent);transition:transform .4s}
.ui-btn-44 .sl-words{letter-spacing:0;transition:letter-spacing .4s}
.ui-btn-44 button:is(:hover,:focus-visible):enabled .sl-words{letter-spacing:.18em}
.ui-btn-44 button:is(:hover,:focus-visible):enabled .sl-brace:first-child{transform:translateX(-5px)}
.ui-btn-44 button:is(:hover,:focus-visible):enabled .sl-brace:last-child{transform:translateX(5px)}
.ui-btn-44 button:active:enabled .sl-words{color:var(--sl-accent)}

.ui-btn-44 .sl-words{transition:color .25s} .ui-btn-44 button:is(:hover,:focus-visible):enabled .sl-words{letter-spacing:0;color:var(--sl-accent)} .ui-btn-44 .sl-brace{flex:none}
.ui-btn-44 button{overflow-wrap:anywhere} .ui-btn-44 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-44,.ui-btn-44::before,.ui-btn-44::after,.ui-btn-44 *,.ui-btn-44 *::before,.ui-btn-44 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-44 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-44,.ui-btn-44::before,.ui-btn-44::after,.ui-btn-44 *,.ui-btn-44 *::before,.ui-btn-44 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
