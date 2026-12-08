// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function SatinThread({ children = '沿光前行', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-24 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} onClick={onClick}>
      <span>{children}</span><span className="sl-knot" aria-hidden="true">✦</span>
    </button>
    
    <style>{`
.ui-btn-24 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-24 *,.ui-btn-24 *::before,.ui-btn-24 *::after{box-sizing:border-box}
.ui-btn-24 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-24 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-24 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-24 svg{flex-shrink:0;overflow:visible}
.ui-btn-24 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-24 button{border-radius:0;background:transparent;padding:0 6px;border-bottom:1px solid color-mix(in srgb,var(--sl-accent) 25%,transparent);gap:28px}
.ui-btn-24 button::after{content:'';position:absolute;left:0;bottom:-2px;width:100%;height:3px;transform:scaleX(0);transform-origin:left;border-radius:99px;background:linear-gradient(90deg,transparent,var(--sl-accent),var(--sl-light));transition:transform .45s ease}
.ui-btn-24 .sl-knot{color:var(--sl-accent);font-size:18px}
.ui-btn-24 button:is(:hover,:focus-visible):enabled::after{transform:scaleX(1)}
.ui-btn-24 button:active:enabled::after{height:5px}

.ui-btn-24 button{overflow-wrap:anywhere} .ui-btn-24 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-24,.ui-btn-24::before,.ui-btn-24::after,.ui-btn-24 *,.ui-btn-24 *::before,.ui-btn-24 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-24 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-24,.ui-btn-24::before,.ui-btn-24::after,.ui-btn-24 *,.ui-btn-24 *::before,.ui-btn-24 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
