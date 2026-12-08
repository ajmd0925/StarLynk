// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState } from 'react';
export default function OpenClasp({ activeLabel = '灵感已解锁', children = '解开灵感锁', onClick = undefined, disabled = false, dark = false } = {}) {
  const [open, setOpen] = useState(false);
  function toggle(event) { setOpen(value => !value); onClick?.(event); }
  return <div className="ui-btn-43 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} aria-pressed={open} onClick={toggle}>
      <svg aria-hidden="true" width="25" height="28" viewBox="0 0 25 28"><path className="sl-shackle" d="M6 13V8a6 6 0 0 1 12 0v5"/><rect x="3" y="12" width="19" height="14" rx="4"/><path className="sl-key" d="M12.5 17v5"/></svg><span>{open ? activeLabel : children}</span>
    </button>
    
    <style>{`
.ui-btn-43 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-43 *,.ui-btn-43 *::before,.ui-btn-43 *::after{box-sizing:border-box}
.ui-btn-43 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-43 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-43 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-43 svg{flex-shrink:0;overflow:visible}
.ui-btn-43 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-43 button{min-width:190px;border-radius:11px;background:var(--sl-deep);color:white}
.ui-btn-43 svg{fill:none;stroke:var(--sl-light);stroke-width:1.6;stroke-linecap:round}
.ui-btn-43 .sl-shackle{transform-origin:6px 13px;transition:transform .35s}
.ui-btn-43 .sl-key{transition:stroke-dasharray .3s;stroke-dasharray:5 0}
.ui-btn-43 button[aria-pressed=true] .sl-shackle{transform:translateY(-2px) rotate(-28deg)}
.ui-btn-43 button[aria-pressed=true] .sl-key{stroke-dasharray:1 8}
.ui-btn-43 button:is(:hover,:focus-visible):enabled{box-shadow:inset 0 0 0 1px var(--sl-light)}

.ui-btn-43 svg{flex:none} .ui-btn-43 button:active:enabled{background:color-mix(in srgb,var(--sl-accent) 25%,var(--sl-deep))}
.ui-btn-43 button{overflow-wrap:anywhere} .ui-btn-43 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-43,.ui-btn-43::before,.ui-btn-43::after,.ui-btn-43 *,.ui-btn-43 *::before,.ui-btn-43 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-43 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-43,.ui-btn-43::before,.ui-btn-43::after,.ui-btn-43 *,.ui-btn-43 *::before,.ui-btn-43 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
