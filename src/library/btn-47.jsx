// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useEffect, useRef, useState } from 'react';
export default function ArchiveProgress({ children = '演示归档', onClick = undefined, disabled = false, dark = false } = {}) {
  const [phase, setPhase] = useState('idle');
  const busy = useRef(false);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => {
    if (disabled) { timers.current.forEach(clearTimeout); busy.current = false; setPhase('idle'); }
  }, [disabled]);
  function archive(event) {
    if (disabled || busy.current) return;
    timers.current.forEach(clearTimeout);
    busy.current = true;
    setPhase('busy');
    timers.current = [setTimeout(() => setPhase('done'), 800), setTimeout(() => { setPhase('idle'); busy.current = false; }, 2300)];
    onClick?.(event);
  }
  return <div className="ui-btn-47 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} onClick={archive} data-phase={phase} aria-busy={phase === 'busy'} aria-disabled={disabled || phase !== 'idle'}>
      <span className="sl-archive" aria-hidden="true">{phase === 'done' ? '✓' : '↓'}</span><span aria-live="polite">{phase === 'busy' ? '正在演示…' : phase === 'done' ? '演示已完成' : children}</span><i className="sl-progress" aria-hidden="true"/>
    </button>
    
    <style>{`
.ui-btn-47 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-47 *,.ui-btn-47 *::before,.ui-btn-47 *::after{box-sizing:border-box}
.ui-btn-47 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-47 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-47 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-47 svg{flex-shrink:0;overflow:visible}
.ui-btn-47 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-47 button{overflow:hidden;min-width:186px;border-radius:9px;background:var(--sl-deep);color:white;padding-bottom:3px}
.ui-btn-47 .sl-archive{display:grid;place-items:center;width:23px;height:23px;border:1px solid var(--sl-light);border-radius:5px;font-size:14px;color:var(--sl-light)}
.ui-btn-47 .sl-progress{position:absolute;left:0;bottom:0;height:3px;width:100%;transform:scaleX(0);transform-origin:left;background:var(--sl-light)}
.ui-btn-47 button[data-phase=busy] .sl-progress{transform:scaleX(1);transition:transform .8s linear}
.ui-btn-47 button[data-phase=done] .sl-progress{transform:scaleX(1)}
.ui-btn-47 button[aria-disabled=true]{cursor:progress}

.ui-btn-47 button{overflow-wrap:anywhere} .ui-btn-47 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-47,.ui-btn-47::before,.ui-btn-47::after,.ui-btn-47 *,.ui-btn-47 *::before,.ui-btn-47 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-47 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-47,.ui-btn-47::before,.ui-btn-47::after,.ui-btn-47 *,.ui-btn-47 *::before,.ui-btn-47 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
