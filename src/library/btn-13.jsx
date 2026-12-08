// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useEffect, useRef, useState } from 'react';

export default function QuietRipple({ children = '落下一圈光', onClick = undefined, disabled = false, dark = false } = {}) {
  const [ripple, setRipple] = useState(null);
  useEffect(() => { const media=matchMedia('(prefers-reduced-motion: reduce)'); const clear=()=>{if(media.matches)setRipple(null)};media.addEventListener('change',clear);return()=>media.removeEventListener('change',clear); }, []);
  const sequence = useRef(0);
  function click(event) {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const rect = event.currentTarget.getBoundingClientRect();
      setRipple({ id: ++sequence.current, x: event.detail ? event.clientX - rect.left : rect.width / 2, y: event.detail ? event.clientY - rect.top : rect.height / 2 });
    }
    onClick?.(event);
  }
  return <div className="ui-btn-13" style={{ '--ink': dark ? '#f6ecff' : '#38204f', '--surface': dark ? '#39234f' : '#fffaff' }}>
    <button type="button" disabled={disabled} onClick={click}>
      {ripple && <i key={ripple.id} className="ripple" aria-hidden="true" style={{ left: ripple.x, top: ripple.y }} onAnimationEnd={() => setRipple(null)} />}
      <span>{children}</span><span className="dot" aria-hidden="true" />
    </button>
    <style>{`
.ui-btn-13{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-btn-13 *,.ui-btn-13 *::before,.ui-btn-13 *::after{box-sizing:border-box}
.ui-btn-13 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:48px;max-width:100%;padding:0 24px;border:0;font:inherit;font-size:14px;font-weight:600;line-height:1.4;cursor:pointer;-webkit-tap-highlight-color:transparent}
.ui-btn-13 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-13 button:focus-visible{outline:2px solid #b766ef;outline-offset:5px}
.ui-btn-13 svg{flex-shrink:0}

.ui-btn-13 button{overflow:hidden;isolation:isolate;border-radius:99px;background:#513080;color:#fff}
.ui-btn-13 button>span{position:relative;z-index:1}
.ui-btn-13 .dot{width:5px;height:5px;border-radius:50%;background:#e8baff}
.ui-btn-13 .ripple{position:absolute;width:300px;height:300px;margin:-150px;border:1px solid #f5daff;background:#e0b0f529;border-radius:50%;pointer-events:none;animation:ui-btn-13-ripple .65s ease-out both}
.ui-btn-13 button:is(:hover,:focus-visible):enabled{background:#63408f}
.ui-btn-13 button:active:enabled{background:#77529f}
@keyframes ui-btn-13-ripple{from{opacity:.9;transform:scale(0)}to{opacity:0;transform:scale(1)}}

.ui-btn-13 .dot{flex:none} .ui-btn-13 button{transition:background .18s}
.ui-btn-13 button{overflow-wrap:anywhere} .ui-btn-13 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-13 *,.ui-btn-13 *::before,.ui-btn-13 *::after{animation:none!important;transition:none!important}
  .ui-btn-13 button,.ui-btn-13 button *,.ui-btn-13 button::before,.ui-btn-13 button::after{transform:none!important}
  .ui-btn-13 .ripple{display:none}
}
@media(prefers-reduced-motion:reduce){.ui-btn-13,.ui-btn-13::before,.ui-btn-13::after,.ui-btn-13 *,.ui-btn-13 *::before,.ui-btn-13 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
