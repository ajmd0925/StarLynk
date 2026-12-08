// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function SoftCandy({ children = '轻轻试一下', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-08" style={{ '--ink': dark ? '#f6ecff' : '#38204f', '--surface': dark ? '#39234f' : '#fffaff' }}>
    <button type="button" disabled={disabled} onClick={onClick}><span>{children}</span><span className="dimple" aria-hidden="true">＋</span></button>
    <style>{`
.ui-btn-08{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-btn-08 *,.ui-btn-08 *::before,.ui-btn-08 *::after{box-sizing:border-box}
.ui-btn-08 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:48px;max-width:100%;padding:0 24px;border:0;font:inherit;font-size:14px;font-weight:600;line-height:1.4;cursor:pointer;-webkit-tap-highlight-color:transparent}
.ui-btn-08 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-08 button:focus-visible{outline:2px solid #b766ef;outline-offset:5px}
.ui-btn-08 svg{flex-shrink:0}

.ui-btn-08 button{border-radius:18px 18px 24px 24px;background:#e8cdfb;color:#482265;box-shadow:inset 0 3px 0 #fff7,inset 0 -4px 0 #b481d34d;transform-origin:center bottom}
.ui-btn-08 .dimple{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#fff6;color:#794599}
.ui-btn-08 button:is(:hover,:focus-visible):enabled{animation:ui-btn-08-bounce .55s both}
.ui-btn-08 button:active:enabled{animation:none;transform:scale(.96,.92)}
@keyframes ui-btn-08-bounce{0%,100%{transform:scale(1)}30%{transform:scale(1.06,.92)}65%{transform:scale(.98,1.06)}}

.ui-btn-08 button{border:1px solid #bd8bd275;transition:box-shadow .2s} .ui-btn-08 .dimple{flex:none} .ui-btn-08 button:is(:hover,:focus-visible):enabled{box-shadow:inset 0 3px 0 #fff8,inset 0 -4px 0 #b481d34d,0 6px 16px #79459926}
.ui-btn-08 button{overflow-wrap:anywhere} .ui-btn-08 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-08 *,.ui-btn-08 *::before,.ui-btn-08 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-08 button,.ui-btn-08 button *,.ui-btn-08 button::before,.ui-btn-08 button::after{transform:none!important}
  
}
@media(prefers-reduced-motion:reduce){.ui-btn-08,.ui-btn-08::before,.ui-btn-08::after,.ui-btn-08 *,.ui-btn-08 *::before,.ui-btn-08 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
