// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function LabelReveal({ children = '看看细节', onClick = undefined, disabled = false, dark = false, hint = '发现更多可能' } = {}) {

  return <div className="ui-btn-12" style={{ '--ink': dark ? '#f6ecff' : '#38204f', '--surface': dark ? '#39234f' : '#fffaff' }}>
    <button type="button" aria-label={children} disabled={disabled} onClick={onClick}>
      <span className="window" aria-hidden="true"><span className="labels"><span>{children}</span><span>{hint}</span></span></span><span className="colon" aria-hidden="true">：</span>
    </button>
    <style>{`
.ui-btn-12{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-btn-12 *,.ui-btn-12 *::before,.ui-btn-12 *::after{box-sizing:border-box}
.ui-btn-12 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:48px;max-width:100%;padding:0 24px;border:0;font:inherit;font-size:14px;font-weight:600;line-height:1.4;cursor:pointer;-webkit-tap-highlight-color:transparent}
.ui-btn-12 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-12 button:focus-visible{outline:2px solid #b766ef;outline-offset:5px}
.ui-btn-12 svg{flex-shrink:0}

.ui-btn-12 button{border-radius:0;background:transparent;color:var(--ink);border-bottom:1px solid #a54bf866;padding:0 4px;gap:20px}
.ui-btn-12 .window{display:grid;overflow:hidden;line-height:1.5}
.ui-btn-12 .labels{display:grid;grid-template-rows:1fr 1fr;height:3em;max-height:1.5em;transition:transform .3s cubic-bezier(.2,.8,.2,1)}
.ui-btn-12 .labels>span{display:block;white-space:nowrap;height:1.5em}
.ui-btn-12 .labels>span:last-child{color:#a54bf8}
.ui-btn-12 .colon{color:#a54bf8;transition:transform .3s}
.ui-btn-12 button:is(:hover,:focus-visible):enabled .labels{transform:translateY(-1.5em)}
.ui-btn-12 button:is(:hover,:focus-visible):enabled .colon{transform:rotate(90deg)}

.ui-btn-12 button{min-width:0} .ui-btn-12 .window{min-width:0;max-width:100%} .ui-btn-12 .labels>span{overflow:hidden;text-overflow:ellipsis} .ui-btn-12 .colon{flex:none}
.ui-btn-12 button{overflow-wrap:anywhere} .ui-btn-12 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-12 *,.ui-btn-12 *::before,.ui-btn-12 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-12 button,.ui-btn-12 button *,.ui-btn-12 button::before,.ui-btn-12 button::after{transform:none!important}
  .ui-btn-12 button:is(:hover,:focus-visible):enabled .labels{transform:translateY(-1.5em)!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-12,.ui-btn-12::before,.ui-btn-12::after,.ui-btn-12 *,.ui-btn-12 *::before,.ui-btn-12 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
