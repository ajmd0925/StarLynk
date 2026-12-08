// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function ThumbWell({ children = '轻按这一刻', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-23 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} onClick={onClick}>
      <span className="sl-well" aria-hidden="true"><i data-motion=""/></span><span>{children}</span>
    </button>
    
    <style>{`
.ui-btn-23 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-23 *,.ui-btn-23 *::before,.ui-btn-23 *::after{box-sizing:border-box}
.ui-btn-23 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-23 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-23 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-23 svg{flex-shrink:0;overflow:visible}
.ui-btn-23 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-23 button{border-radius:99px;border-color:color-mix(in srgb,var(--sl-accent) 18%,transparent);background:linear-gradient(150deg,var(--sl-paper),color-mix(in srgb,var(--sl-light) 32%,var(--sl-paper)));box-shadow:inset 2px 2px 4px #ffffff80,inset -2px -3px 5px #21122f15;transition:box-shadow .15s}
.ui-btn-23 .sl-well{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;box-shadow:inset 2px 3px 5px #21122f25,inset -2px -2px 4px #ffffff60;transition:box-shadow .15s}
.ui-btn-23 .sl-well i{width:10px;height:10px;border:1px solid var(--sl-accent);border-radius:50%;transition:transform .15s}
.ui-btn-23 button:active:enabled{box-shadow:inset 3px 4px 9px #21122f36,inset -1px -1px 3px #ffffff40}
.ui-btn-23 button:active:enabled .sl-well{box-shadow:inset 3px 4px 6px #21122f40}
.ui-btn-23 button:active:enabled i{transform:scale(.7)}

.ui-btn-23 .sl-well{flex:none} .ui-btn-23 button:is(:hover,:focus-visible):enabled{border-color:var(--sl-accent)} .ui-btn-23 button:focus-visible .sl-well{box-shadow:inset 2px 3px 5px #21122f25,0 0 0 2px color-mix(in srgb,var(--sl-accent) 25%,transparent)}
.ui-btn-23 button{overflow-wrap:anywhere} .ui-btn-23 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-23,.ui-btn-23::before,.ui-btn-23::after,.ui-btn-23 *,.ui-btn-23 *::before,.ui-btn-23 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-23 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-23,.ui-btn-23::before,.ui-btn-23::after,.ui-btn-23 *,.ui-btn-23 *::before,.ui-btn-23 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
