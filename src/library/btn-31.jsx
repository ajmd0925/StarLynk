// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useEffect, useRef } from 'react';
export default function CompassNeedle({ children = '找到方向', onClick = undefined, disabled = false, dark = false } = {}) {
  const frame = useRef(0), target = useRef(null);
  useEffect(() => {
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    const sync=()=>{if(media.matches||disabled){cancelAnimationFrame(frame.current);target.current?.style.setProperty('--sl-angle','45deg');}};
    sync();media.addEventListener('change',sync);
    return()=>{cancelAnimationFrame(frame.current);media.removeEventListener('change',sync);};
  }, [disabled]);
  function move(event) {
    if (disabled || event.pointerType === 'touch' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const button = event.currentTarget;target.current=button;
    const rect = button.querySelector('.sl-compass').getBoundingClientRect();
    const angle = Math.atan2(event.clientY - rect.top - rect.height / 2, event.clientX - rect.left - rect.width / 2) * 180 / Math.PI + 90;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => button.style.setProperty('--sl-angle', `${angle}deg`));
  }
  function reset(event) {
    cancelAnimationFrame(frame.current);
    event.currentTarget.style.setProperty('--sl-angle', '45deg');
  }
  return <div className="ui-btn-31 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} onClick={onClick} onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset} onBlur={reset}>
      <span className="sl-compass" aria-hidden="true"><i data-motion=""/></span><span>{children}</span>
    </button>
    
    <style>{`
.ui-btn-31 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-31 *,.ui-btn-31 *::before,.ui-btn-31 *::after{box-sizing:border-box}
.ui-btn-31 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-31 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-31 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-31 svg{flex-shrink:0;overflow:visible}
.ui-btn-31 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-31 button{border-radius:6px;background:var(--sl-paper);border-color:color-mix(in srgb,var(--sl-accent) 32%,transparent);--sl-angle:45deg}
.ui-btn-31 .sl-compass{position:relative;display:grid;place-items:center;width:30px;height:30px;border:1px solid var(--sl-accent);border-radius:50%;background:color-mix(in srgb,var(--sl-light) 15%,transparent)}
.ui-btn-31 .sl-compass::after{content:'';position:absolute;width:4px;height:4px;background:var(--sl-paper);border:1px solid var(--sl-accent);border-radius:50%}
.ui-btn-31 .sl-compass i{width:8px;height:22px;background:linear-gradient(var(--sl-accent) 50%,color-mix(in srgb,var(--sl-light) 50%,var(--sl-deep)) 50%);clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);transform:rotate(var(--sl-angle));transition:transform .18s ease-out}

.ui-btn-31 .sl-compass{flex:none;box-shadow:inset 0 0 0 3px var(--sl-paper)} .ui-btn-31 button:is(:hover,:focus-visible):enabled{border-color:var(--sl-accent)}
.ui-btn-31 button{overflow-wrap:anywhere} .ui-btn-31 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-31,.ui-btn-31::before,.ui-btn-31::after,.ui-btn-31 *,.ui-btn-31 *::before,.ui-btn-31 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-31 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-31,.ui-btn-31::before,.ui-btn-31::after,.ui-btn-31 *,.ui-btn-31 *::before,.ui-btn-31 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
