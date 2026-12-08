// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState } from 'react';

export default function PetalBookmark({ children = '收藏灵感', onClick = undefined, disabled = false, dark = false, defaultPressed = false, onPressedChange = undefined } = {}) {
  const [active, setActive] = useState(defaultPressed);
  function click(event) {
    const next = !active;
    setActive(next);
    onPressedChange?.(next);
    onClick?.(event);
  }
  return <div className="ui-btn-14" style={{ '--ink': dark ? '#f6ecff' : '#38204f', '--surface': dark ? '#39234f' : '#fffaff' }}>
    <button type="button" disabled={disabled} aria-pressed={active} onClick={click}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path pathLength="1" d="M12 20S3 15 3 8.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 9 1.5C21 15 12 20 12 20Z" /></svg><span>{children}</span>
    </button>
    <style>{`
.ui-btn-14{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-btn-14 *,.ui-btn-14 *::before,.ui-btn-14 *::after{box-sizing:border-box}
.ui-btn-14 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:48px;max-width:100%;padding:0 24px;border:0;font:inherit;font-size:14px;font-weight:600;line-height:1.4;cursor:pointer;-webkit-tap-highlight-color:transparent}
.ui-btn-14 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-14 button:focus-visible{outline:2px solid #b766ef;outline-offset:5px}
.ui-btn-14 svg{flex-shrink:0}

.ui-btn-14 button{border:1px solid #b98bca77;border-radius:12px;background:var(--surface);color:var(--ink);transition:background .2s,border-color .2s}
.ui-btn-14 path{fill:transparent;stroke:#b15a99;stroke-width:1.6;stroke-linejoin:round;transition:fill .25s,transform .35s cubic-bezier(.2,1.6,.4,1);transform-origin:12px 12px}
.ui-btn-14 button[aria-pressed=true]{background:#f2d9ea;color:#6e285b;border-color:#d59cbe}
.ui-btn-14 button[aria-pressed=true] path{fill:#c863a1;stroke:#a3427d;transform:scale(1.08)}
.ui-btn-14 button:is(:hover,:focus-visible):enabled path{stroke:#d05ba6}

.ui-btn-14 button[aria-pressed=true]{box-shadow:inset 0 1px 0 #fff8,0 3px 12px #a3427d18} .ui-btn-14 button:active:enabled{border-color:#a3427d} .ui-btn-14 svg{overflow:visible}
.ui-btn-14 button{overflow-wrap:anywhere} .ui-btn-14 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-14 *,.ui-btn-14 *::before,.ui-btn-14 *::after{animation:none!important;transition:none!important}
  .ui-btn-14 button,.ui-btn-14 button *,.ui-btn-14 button::before,.ui-btn-14 button::after{transform:none!important}
  
}
@media(prefers-reduced-motion:reduce){.ui-btn-14,.ui-btn-14::before,.ui-btn-14::after,.ui-btn-14 *,.ui-btn-14 *::before,.ui-btn-14 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
