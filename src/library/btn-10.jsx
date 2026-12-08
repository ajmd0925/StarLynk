// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function FoldedNote({ children = '收好这一页', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-10" style={{ '--ink': dark ? '#f6ecff' : '#38204f', '--surface': dark ? '#39234f' : '#fffaff' }}>
    <button type="button" disabled={disabled} onClick={onClick}><span className="pin" aria-hidden="true" /><span>{children}</span><i className="fold" aria-hidden="true" /></button>
    <style>{`
.ui-btn-10{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-btn-10 *,.ui-btn-10 *::before,.ui-btn-10 *::after{box-sizing:border-box}
.ui-btn-10 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:48px;max-width:100%;padding:0 24px;border:0;font:inherit;font-size:14px;font-weight:600;line-height:1.4;cursor:pointer;-webkit-tap-highlight-color:transparent}
.ui-btn-10 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-10 button:focus-visible{outline:2px solid #b766ef;outline-offset:5px}
.ui-btn-10 svg{flex-shrink:0}

.ui-btn-10 button{padding:0 36px 0 20px;background:#f3e9d6;color:#594738;border-radius:3px;box-shadow:0 3px 0 #9d7e8a26;isolation:isolate}
.ui-btn-10 .pin{width:6px;height:6px;background:#9b6caa;border-radius:50%;box-shadow:0 0 0 3px #9b6caa17}
.ui-btn-10 .fold{position:absolute;right:0;bottom:0;width:25px;height:25px;background:linear-gradient(135deg,#d9c7a9 49%,#fff9ed 50%);clip-path:polygon(0 100%,0 0,100% 0);transform-origin:bottom right;transform:scale(.64);transition:transform .25s}
.ui-btn-10 button:is(:hover,:focus-visible):enabled .fold{transform:scale(1)}
.ui-btn-10 button:active:enabled{box-shadow:0 1px 0 #9d7e8a26}

.ui-btn-10 button{overflow-wrap:anywhere} .ui-btn-10 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-10 *,.ui-btn-10 *::before,.ui-btn-10 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-10 button,.ui-btn-10 button *,.ui-btn-10 button::before,.ui-btn-10 button::after{transform:none!important}
  
}
@media(prefers-reduced-motion:reduce){.ui-btn-10,.ui-btn-10::before,.ui-btn-10::after,.ui-btn-10 *,.ui-btn-10 *::before,.ui-btn-10 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
