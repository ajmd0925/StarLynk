// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState } from 'react';
export default function NotchedDial({ children = '切换专注强度', onClick = undefined, disabled = false, dark = false } = {}) {
  const levels = ['轻柔', '均衡', '专注'];
  const [level, setLevel] = useState(0);
  function advance(event) { setLevel(value => (value + 1) % levels.length); onClick?.(event); }
  return <div className="ui-btn-42 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} onClick={advance}>
      <span className="sl-dial" aria-hidden="true"><i style={{transform:`rotate(${level*100-100}deg)`}}/></span><span><span className="sl-caption">{children}</span><strong aria-live="polite">{levels[level]}</strong></span>
    </button>
    
    <style>{`
.ui-btn-42 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-42 *,.ui-btn-42 *::before,.ui-btn-42 *::after{box-sizing:border-box}
.ui-btn-42 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-42 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-42 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-42 svg{flex-shrink:0;overflow:visible}
.ui-btn-42 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-42 button{min-width:190px;justify-content:flex-start;background:var(--sl-paper);border-color:color-mix(in srgb,var(--sl-accent) 25%,transparent);padding:10px 22px;gap:17px}
.ui-btn-42 .sl-dial{position:relative;display:grid;place-items:center;width:35px;height:35px;border:3px dotted var(--sl-accent);border-radius:50%}
.ui-btn-42 .sl-dial i{position:absolute;inset:4px;border-radius:50%;background:var(--sl-deep);transition:transform .35s}
.ui-btn-42 .sl-dial i::before{content:'';position:absolute;top:3px;left:9px;width:2px;height:6px;background:var(--sl-light);border-radius:2px}
.ui-btn-42 .sl-caption{display:block;font-size:10px;font-weight:400;opacity:.65}
.ui-btn-42 strong{display:block;font-size:14px;letter-spacing:.15em}
.ui-btn-42 button:active:enabled .sl-dial{border-style:solid}

.ui-btn-42 .sl-dial{flex:none} .ui-btn-42 strong{font-variant-numeric:tabular-nums} .ui-btn-42 button:is(:hover,:focus-visible):enabled{border-color:var(--sl-accent)} .ui-btn-42 .sl-caption{font-size:11px;opacity:.8}
.ui-btn-42 button{overflow-wrap:anywhere} .ui-btn-42 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-42,.ui-btn-42::before,.ui-btn-42::after,.ui-btn-42 *,.ui-btn-42 *::before,.ui-btn-42 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-42 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-42,.ui-btn-42::before,.ui-btn-42::after,.ui-btn-42 *,.ui-btn-42 *::before,.ui-btn-42 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
