// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function SplitCurtain({ children = '打开新一页', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-07" style={{ '--ink': dark ? '#f6ecff' : '#38204f', '--surface': dark ? '#39234f' : '#fffaff' }}>
    <button type="button" disabled={disabled} onClick={onClick}><span>{children}</span><span aria-hidden="true">↗</span></button>
    <style>{`
.ui-btn-07{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-btn-07 *,.ui-btn-07 *::before,.ui-btn-07 *::after{box-sizing:border-box}
.ui-btn-07 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:48px;max-width:100%;padding:0 24px;border:0;font:inherit;font-size:14px;font-weight:600;line-height:1.4;cursor:pointer;-webkit-tap-highlight-color:transparent}
.ui-btn-07 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-07 button:focus-visible{outline:2px solid #b766ef;outline-offset:5px}
.ui-btn-07 svg{flex-shrink:0}

.ui-btn-07 button{isolation:isolate;overflow:hidden;border-radius:8px;background:var(--surface);color:var(--ink);box-shadow:inset 0 0 0 1px #a54bf85c;transition:color .25s}
.ui-btn-07 button::before,.ui-btn-07 button::after{content:'';position:absolute;z-index:-1;top:0;width:51%;height:100%;background:#6230c8;transition:transform .32s cubic-bezier(.2,.8,.2,1)}
.ui-btn-07 button::before{left:0;transform:translateX(-101%)}
.ui-btn-07 button::after{right:0;transform:translateX(101%);background:#8543d2}
.ui-btn-07 button:is(:hover,:focus-visible):enabled{color:white}
.ui-btn-07 button:is(:hover,:focus-visible):enabled::before,.ui-btn-07 button:is(:hover,:focus-visible):enabled::after{transform:translateX(0)}
.ui-btn-07 button:active:enabled{filter:brightness(.9)}

.ui-btn-07 button::before,.ui-btn-07 button::after{width:calc(50% + 1px)} .ui-btn-07 button>span:last-child{flex:none} .ui-btn-07 button{transition:color .2s,box-shadow .2s} .ui-btn-07 button:is(:hover,:focus-visible):enabled{box-shadow:0 5px 16px #6230c826}
.ui-btn-07 button{overflow-wrap:anywhere} .ui-btn-07 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-07 *,.ui-btn-07 *::before,.ui-btn-07 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-07 button,.ui-btn-07 button *,.ui-btn-07 button::before,.ui-btn-07 button::after{transform:none!important}
  .ui-btn-07 button:not(:hover):not(:focus-visible)::before,.ui-btn-07 button:not(:hover):not(:focus-visible)::after{visibility:hidden}
}
@media(prefers-reduced-motion:reduce){.ui-btn-07,.ui-btn-07::before,.ui-btn-07::after,.ui-btn-07 *,.ui-btn-07 *::before,.ui-btn-07 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
