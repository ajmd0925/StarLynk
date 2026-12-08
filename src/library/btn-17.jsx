// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useEffect, useId, useRef, useState } from 'react';

export default function HoldToConfirm({ successLabel = '已经确认', children = '长按确认', onClick = undefined, disabled = false, dark = false } = {}) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const hintId = useId();
  const frame = useRef();
  const confirmTimer=useRef(), syncVisual=useRef(null);
  const resetTimer = useRef();
  const holding = useRef(false);
  const confirmed = useRef(false);
  function cancel() {
    cancelAnimationFrame(frame.current);
    clearTimeout(confirmTimer.current);syncVisual.current=null;
    holding.current = false;
    if (!confirmed.current) setProgress(0);
  }
  function finish(event) {
    if (disabled || confirmed.current) return;
    cancelAnimationFrame(frame.current);
    clearTimeout(confirmTimer.current);syncVisual.current=null;
    holding.current = false;
    confirmed.current = true;
    setProgress(1);
    setDone(true);
    resetTimer.current = setTimeout(() => {
      confirmed.current = false;
      setDone(false);
      setProgress(0);
    }, 1800);
    onClick?.(event);
  }
  function start(event) {
    if (disabled || holding.current || confirmed.current) return;
    holding.current = true;
    const started = performance.now();
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    function tick(now) {
      if (!holding.current) return;
      const next = Math.min((now - started) / 1000, 1);
      if (!motion.matches) setProgress(next);
      if (next < 1 && !motion.matches) frame.current = requestAnimationFrame(tick);
    }
    syncVisual.current=()=>{cancelAnimationFrame(frame.current);if(motion.matches)setProgress(0);else if(holding.current)frame.current=requestAnimationFrame(tick);};
    syncVisual.current();
    confirmTimer.current=setTimeout(()=>finish(event),1000);
  }
  function pointerStart(event) {
    if (event.button !== 0 || !event.isPrimary || disabled) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    start(event);
  }
  function keyStart(event) {
    if (![' ', 'Enter'].includes(event.key)) return;
    event.preventDefault();
    if (!event.repeat) start(event);
  }
  function keyEnd(event) {
    if ([' ', 'Enter'].includes(event.key)) { event.preventDefault(); cancel(); }
  }
  useEffect(() => { if (disabled) cancel(); }, [disabled]);
  useEffect(() => {
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    const sync=()=>syncVisual.current?.();media.addEventListener('change',sync);
    return()=>{cancelAnimationFrame(frame.current);clearTimeout(confirmTimer.current);clearTimeout(resetTimer.current);media.removeEventListener('change',sync);};
  }, []);
  return <div className="ui-btn-17" style={{ '--ink': dark ? '#f6ecff' : '#38204f', '--surface': dark ? '#39234f' : '#fffaff' }}>
    <div className="hold-wrap">
      <button type="button" disabled={disabled} aria-describedby={hintId} onPointerDown={pointerStart} onPointerUp={cancel} onPointerCancel={cancel} onLostPointerCapture={cancel} onBlur={cancel} onKeyDown={keyStart} onKeyUp={keyEnd} onClick={event => { if (event.detail === 0) finish(event); }} style={{ '--progress': progress }}>
        <i className="fill" aria-hidden="true" /><span className="symbol" aria-hidden="true">{done ? '✓' : '＋'}</span><span aria-live="polite">{done ? successLabel : children}</span>
      </button>
      <small id={hintId}>按住约一秒 · 松开取消</small>
    </div>
    <style>{`
.ui-btn-17{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-btn-17 *,.ui-btn-17 *::before,.ui-btn-17 *::after{box-sizing:border-box}
.ui-btn-17 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:48px;max-width:100%;padding:0 24px;border:0;font:inherit;font-size:14px;font-weight:600;line-height:1.4;cursor:pointer;-webkit-tap-highlight-color:transparent}
.ui-btn-17 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-17 button:focus-visible{outline:2px solid #b766ef;outline-offset:5px}
.ui-btn-17 svg{flex-shrink:0}

.ui-btn-17 .hold-wrap{display:grid;justify-items:center;gap:12px;max-width:100%}
.ui-btn-17 button{overflow:hidden;isolation:isolate;touch-action:none;user-select:none;border:1px solid #ae82c9;border-radius:10px;color:var(--ink);background:var(--surface)}
.ui-btn-17 .fill{position:absolute;inset:0;z-index:-1;width:calc(var(--progress)*100%);background:#c481fb50;border-right:1px solid #a54bf8}
.ui-btn-17 .symbol{display:grid;place-items:center;width:22px;height:22px;border:1px solid #af7ac2;border-radius:50%;font-size:13px}
.ui-btn-17 small{font-size:10px;font-weight:400;opacity:.65}

.ui-btn-17 .fill{width:100%;transform:scaleX(var(--progress));transform-origin:left} .ui-btn-17 small{font-size:11px;opacity:.8}
.ui-btn-17 button{overflow-wrap:anywhere} .ui-btn-17 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-17 *,.ui-btn-17 *::before,.ui-btn-17 *::after{animation:none!important;transition:none!important}
  .ui-btn-17 button,.ui-btn-17 button *,.ui-btn-17 button::before,.ui-btn-17 button::after{transform:none!important}
  
}
@media(prefers-reduced-motion:reduce){.ui-btn-17,.ui-btn-17::before,.ui-btn-17::after,.ui-btn-17 *,.ui-btn-17 *::before,.ui-btn-17 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
