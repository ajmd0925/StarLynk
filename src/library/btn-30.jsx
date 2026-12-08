// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState } from 'react';
export default function WaveMute({ activeLabel = '声音已开启', children = '开启声音', onClick = undefined, disabled = false, dark = false } = {}) {
  const [active, setActive] = useState(false);
  function toggle(event) { setActive(value => !value); onClick?.(event); }
  return <div className="ui-btn-30 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} aria-pressed={active} onClick={toggle}>
      <span className="sl-wave" aria-hidden="true">{[8,16,23,16,8].map((h,i)=><i key={i} style={{'--h':`${h}px`}}/>)}</span><span>{active ? activeLabel : children}</span>
    </button>
    
    <style>{`
.ui-btn-30 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-30 *,.ui-btn-30 *::before,.ui-btn-30 *::after{box-sizing:border-box}
.ui-btn-30 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-30 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-30 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-30 svg{flex-shrink:0;overflow:visible}
.ui-btn-30 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-30 button{min-width:186px;background:var(--sl-deep);color:white;border-radius:99px}
.ui-btn-30 .sl-wave{display:flex;align-items:center;justify-content:center;gap:3px;height:26px;width:30px}
.ui-btn-30 .sl-wave i{width:3px;height:var(--h);transform:scaleY(calc(3 / 23));border-radius:3px;background:var(--sl-light);transition:transform .3s}
.ui-btn-30 button[aria-pressed=true] i{transform:scaleY(1)}
.ui-btn-30 button:is(:hover,:focus-visible):enabled{box-shadow:inset 0 0 0 1px var(--sl-light)}

.ui-btn-30 button{overflow-wrap:anywhere} .ui-btn-30 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-30,.ui-btn-30::before,.ui-btn-30::after,.ui-btn-30 *,.ui-btn-30 *::before,.ui-btn-30 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-30 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-30,.ui-btn-30::before,.ui-btn-30::after,.ui-btn-30 *,.ui-btn-30 *::before,.ui-btn-30 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
