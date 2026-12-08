// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useEffect, useRef, useState } from 'react';

export default function ReceiptStamp({ children = '签收灵感', onClick = undefined, disabled = false, dark = false } = {}) {
  const [signed, setSigned] = useState(false);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  function click(event) {
    clearTimeout(timer.current);
    setSigned(true);
    timer.current = setTimeout(() => setSigned(false), 1800);
    onClick?.(event);
  }
  return <div className="ui-btn-19" style={{ '--ink': dark ? '#f6ecff' : '#38204f', '--surface': dark ? '#39234f' : '#fffaff' }}>
    <button type="button" disabled={disabled} onClick={click} className={signed ? 'signed' : ''}>
      <span>{children}</span><span className="stamp" aria-hidden="true">{signed ? '已签' : '收'}</span><span className="sr" role="status">{signed ? '签收完成' : ''}</span>
    </button>
    <style>{`
.ui-btn-19{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-btn-19 *,.ui-btn-19 *::before,.ui-btn-19 *::after{box-sizing:border-box}
.ui-btn-19 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:48px;max-width:100%;padding:0 24px;border:0;font:inherit;font-size:14px;font-weight:600;line-height:1.4;cursor:pointer;-webkit-tap-highlight-color:transparent}
.ui-btn-19 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-19 button:focus-visible{outline:2px solid #b766ef;outline-offset:5px}
.ui-btn-19 svg{flex-shrink:0}

.ui-btn-19 button{border:1px solid #c4a9ac;border-radius:6px;background:#fcf3e7;color:#634551;gap:24px}
.ui-btn-19 .stamp{display:grid;place-items:center;width:30px;height:30px;border:1px dashed #bc9299;border-radius:50%;font-size:10px;color:#a47784;letter-spacing:.05em}
.ui-btn-19 button:is(:hover,:focus-visible):enabled .stamp{border-color:#aa4b71;color:#aa4b71}
.ui-btn-19 .signed .stamp{border:2px double #aa4b71;color:#aa4b71;animation:ui-btn-19-stamp .28s ease-out both}
.ui-btn-19 .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@keyframes ui-btn-19-stamp{from{transform:scale(1.65) rotate(-16deg);opacity:0}to{transform:scale(1) rotate(-8deg);opacity:1}}

.ui-btn-19 .stamp{flex:none} .ui-btn-19 button{transition:box-shadow .2s} .ui-btn-19 button:is(:hover,:focus-visible):enabled{box-shadow:0 4px 12px #63455120} .ui-btn-19 .signed .stamp{background:#aa4b710c}
.ui-btn-19 button{overflow-wrap:anywhere} .ui-btn-19 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-19 *,.ui-btn-19 *::before,.ui-btn-19 *::after{animation:none!important;transition:none!important}
  .ui-btn-19 button,.ui-btn-19 button *,.ui-btn-19 button::before,.ui-btn-19 button::after{transform:none!important}
  
}
@media(prefers-reduced-motion:reduce){.ui-btn-19,.ui-btn-19::before,.ui-btn-19::after,.ui-btn-19 *,.ui-btn-19 *::before,.ui-btn-19 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
