// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function BookSpine({ children = '翻开下一页', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-29 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} onClick={onClick} aria-label={typeof children === 'string' ? children : '翻开下一页'}>
      <span className="sl-book" data-motion="" aria-hidden="true"><span className="sl-front">{children}<small>序</small></span><span className="sl-back">新的一页 <small>→</small></span></span>
    </button>
    
    <style>{`
.ui-btn-29 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-29 *,.ui-btn-29 *::before,.ui-btn-29 *::after{box-sizing:border-box}
.ui-btn-29 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-29 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-29 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-29 svg{flex-shrink:0;overflow:visible}
.ui-btn-29 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-29 button{padding:0;width:184px;min-height:52px;background:transparent;perspective:600px;border-radius:5px}
.ui-btn-29 .sl-book{display:block;position:relative;width:100%;height:50px;transform-style:preserve-3d;transition:transform .5s cubic-bezier(.2,.7,.2,1)}
.ui-btn-29 .sl-front,.ui-btn-29 .sl-back{position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;padding:0 21px;border-left:5px solid var(--sl-accent);border-radius:5px;background:var(--sl-deep);color:white;backface-visibility:hidden}
.ui-btn-29 .sl-front{transform:translateZ(25px)}
.ui-btn-29 .sl-back{transform:rotateX(-90deg) translateZ(25px);background:color-mix(in srgb,var(--sl-accent) 35%,var(--sl-deep))}
.ui-btn-29 small{font-size:11px;font-weight:400;opacity:.7}
.ui-btn-29 button:is(:hover,:focus-visible):enabled .sl-book{transform:rotateX(90deg)}

.ui-btn-29 button{width:min(240px,100%)} .ui-btn-29 .sl-front,.ui-btn-29 .sl-back{gap:12px;overflow-wrap:anywhere;font-size:13px;line-height:1.35} .ui-btn-29 small{flex:none}
.ui-btn-29 button{overflow-wrap:anywhere} .ui-btn-29 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-29,.ui-btn-29::before,.ui-btn-29::after,.ui-btn-29 *,.ui-btn-29 *::before,.ui-btn-29 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-29 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-29,.ui-btn-29::before,.ui-btn-29::after,.ui-btn-29 *,.ui-btn-29 *::before,.ui-btn-29 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
