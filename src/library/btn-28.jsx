// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState } from 'react';
export default function AddToCheck({ activeLabel = '已加入清单', children = '加入清单', onClick = undefined, disabled = false, dark = false } = {}) {
  const [active, setActive] = useState(false);
  function toggle(event) { setActive(value => !value); onClick?.(event); }
  return <div className="ui-btn-28 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} aria-pressed={active} onClick={toggle}>
      <span className="sl-add" aria-hidden="true"><i/><i/></span><span>{active ? activeLabel : children}</span>
    </button>
    
    <style>{`
.ui-btn-28 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-28 *,.ui-btn-28 *::before,.ui-btn-28 *::after{box-sizing:border-box}
.ui-btn-28 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-28 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-28 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-28 svg{flex-shrink:0;overflow:visible}
.ui-btn-28 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-28 button{min-width:180px;border-radius:10px;border-color:color-mix(in srgb,var(--sl-accent) 30%,transparent)}
.ui-btn-28 .sl-add{position:relative;width:24px;height:24px;border-radius:7px;background:var(--sl-deep);color:white}
.ui-btn-28 .sl-add i{position:absolute;left:6px;top:11px;width:12px;height:2px;background:currentColor;border-radius:2px;transition:transform .25s}
.ui-btn-28 .sl-add i:last-child{transform:rotate(90deg)}
.ui-btn-28 button[aria-pressed=true]{background:color-mix(in srgb,var(--sl-light) 22%,var(--sl-paper))}
.ui-btn-28 button[aria-pressed=true] i:first-child{transform:translate(-1px,2px) rotate(45deg) scaleX(.5833)}
.ui-btn-28 button[aria-pressed=true] i:last-child{width:12px;transform:translate(3px,0) rotate(-45deg)}

.ui-btn-28 button{overflow-wrap:anywhere} .ui-btn-28 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-28,.ui-btn-28::before,.ui-btn-28::after,.ui-btn-28 *,.ui-btn-28 *::before,.ui-btn-28 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-28 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-28,.ui-btn-28::before,.ui-btn-28::after,.ui-btn-28 *,.ui-btn-28 *::before,.ui-btn-28 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
