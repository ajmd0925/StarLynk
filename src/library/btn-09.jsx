// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function ArrowFold({ children = '循光前往', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-09" style={{ '--ink': dark ? '#f6ecff' : '#38204f', '--surface': dark ? '#39234f' : '#fffaff' }}>
    <button type="button" disabled={disabled} onClick={onClick}>
      <span>{children}</span><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><g><path d="M4 12h15M13 6l6 6-6 6" /></g></svg>
    </button>
    <style>{`
.ui-btn-09{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-btn-09 *,.ui-btn-09 *::before,.ui-btn-09 *::after{box-sizing:border-box}
.ui-btn-09 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:48px;max-width:100%;padding:0 24px;border:0;font:inherit;font-size:14px;font-weight:600;line-height:1.4;cursor:pointer;-webkit-tap-highlight-color:transparent}
.ui-btn-09 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-09 button:focus-visible{outline:2px solid #b766ef;outline-offset:5px}
.ui-btn-09 svg{flex-shrink:0}

.ui-btn-09 button{border-radius:99px;background:#422062;color:#fff;padding-right:13px}
.ui-btn-09 svg{padding:3px;border-radius:50%;background:#ffffff15;overflow:visible;transition:background .25s}
.ui-btn-09 svg g{transform-origin:12px 12px;transition:transform .3s cubic-bezier(.2,.8,.2,1)}
.ui-btn-09 button:is(:hover,:focus-visible):enabled svg{background:#e8b8ff38}
.ui-btn-09 button:is(:hover,:focus-visible):enabled g{transform:rotate(-45deg)}
.ui-btn-09 button:active:enabled svg{background:#e8b8ff66}

.ui-btn-09 button{border:1px solid #ad7bd366;transition:box-shadow .2s} .ui-btn-09 button:is(:hover,:focus-visible):enabled{box-shadow:0 5px 18px #42206232} .ui-btn-09 svg{width:28px;height:28px;padding:5px}
.ui-btn-09 button{overflow-wrap:anywhere} .ui-btn-09 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-09 *,.ui-btn-09 *::before,.ui-btn-09 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-09 button,.ui-btn-09 button *,.ui-btn-09 button::before,.ui-btn-09 button::after{transform:none!important}
  
}
@media(prefers-reduced-motion:reduce){.ui-btn-09,.ui-btn-09::before,.ui-btn-09::after,.ui-btn-09 *,.ui-btn-09 *::before,.ui-btn-09 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
