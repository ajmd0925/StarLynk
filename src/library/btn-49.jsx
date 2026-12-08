// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState } from 'react';
export default function CountOneMore({ children = '再添一份灵感', onClick = undefined, disabled = false, dark = false } = {}) {
  const [count, setCount] = useState(0);
  function increment(event) { setCount(value => value + 1); onClick?.(event); }
  return <div className="ui-btn-49 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} onClick={increment}>
      <span>{children}</span><span className="sl-count"><span key={count} aria-hidden="true">{count}</span></span><span className="sl-sr" role="status">已记录 {count} 份灵感</span>
    </button>
    
    <style>{`
.ui-btn-49 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-49 *,.ui-btn-49 *::before,.ui-btn-49 *::after{box-sizing:border-box}
.ui-btn-49 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-49 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-49 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-49 svg{flex-shrink:0;overflow:visible}
.ui-btn-49 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-49 button{padding-right:8px;border-radius:10px;background:var(--sl-deep);color:white;gap:22px}
.ui-btn-49 .sl-count{display:grid;place-items:center;min-width:39px;height:34px;padding:0 8px;border-radius:6px;background:#ffffff16;border:1px solid #ffffff20;font-variant-numeric:tabular-nums;overflow:hidden}
.ui-btn-49 .sl-count>span{animation:sl-btn-49-number .2s ease-out both}
.ui-btn-49 button:is(:hover,:focus-visible):enabled .sl-count{background:#ffffff26}
@keyframes sl-btn-49-number{from{transform:translateY(16px);opacity:0}to{transform:translateY(0);opacity:1}}

.ui-btn-49 .sl-count{flex:none;min-width:44px;height:36px} .ui-btn-49 button{gap:14px} .ui-btn-49 button>span:first-child{min-width:0;overflow-wrap:anywhere}
.ui-btn-49 button{overflow-wrap:anywhere} .ui-btn-49 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-49,.ui-btn-49::before,.ui-btn-49::after,.ui-btn-49 *,.ui-btn-49 *::before,.ui-btn-49 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-49 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-49,.ui-btn-49::before,.ui-btn-49::after,.ui-btn-49 *,.ui-btn-49 *::before,.ui-btn-49 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
