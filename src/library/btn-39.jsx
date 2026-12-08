// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState } from 'react';
export default function MoonPhase({ activeLabel = '满月已点亮', children = '点亮满月', onClick = undefined, disabled = false, dark = false } = {}) {
  const [full, setFull] = useState(false);
  function toggle(event) { setFull(value => !value); onClick?.(event); }
  return <div className="ui-btn-39 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} aria-pressed={full} onClick={toggle}>
      <span className="sl-moon" aria-hidden="true"><i/></span><span>{full ? activeLabel : children}</span>
    </button>
    
    <style>{`
.ui-btn-39 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-39 *,.ui-btn-39 *::before,.ui-btn-39 *::after{box-sizing:border-box}
.ui-btn-39 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-39 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-39 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-39 svg{flex-shrink:0;overflow:visible}
.ui-btn-39 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-39 button{min-width:185px;background:var(--sl-deep);color:white;border-radius:18px 4px 18px 4px}
.ui-btn-39 .sl-moon{position:relative;overflow:hidden;width:25px;height:25px;border-radius:50%;background:var(--sl-light);box-shadow:0 0 0 4px #ffffff08}
.ui-btn-39 .sl-moon i{position:absolute;left:8px;top:-5px;width:26px;height:26px;border-radius:50%;background:var(--sl-deep);transition:transform .4s ease}
.ui-btn-39 button[aria-pressed=true] .sl-moon i{transform:translateX(24px)}
.ui-btn-39 button[aria-pressed=true] .sl-moon{box-shadow:0 0 12px color-mix(in srgb,var(--sl-light) 35%,transparent)}

.ui-btn-39 .sl-moon{flex:none;border:1px solid #ffffff40}
.ui-btn-39 button{overflow-wrap:anywhere} .ui-btn-39 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-39,.ui-btn-39::before,.ui-btn-39::after,.ui-btn-39 *,.ui-btn-39 *::before,.ui-btn-39 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-39 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-39,.ui-btn-39::before,.ui-btn-39::after,.ui-btn-39 *,.ui-btn-39 *::before,.ui-btn-39 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
