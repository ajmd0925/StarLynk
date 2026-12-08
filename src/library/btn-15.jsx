// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function LayeredKey({ children = '按下好灵感', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-15" style={{ '--ink': dark ? '#f6ecff' : '#38204f', '--surface': dark ? '#39234f' : '#fffaff' }}>
    <div className="plinth"><button type="button" disabled={disabled} onClick={onClick}><span>{children}</span><kbd aria-hidden="true">↵</kbd></button></div>
    <style>{`
.ui-btn-15{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-btn-15 *,.ui-btn-15 *::before,.ui-btn-15 *::after{box-sizing:border-box}
.ui-btn-15 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:48px;max-width:100%;padding:0 24px;border:0;font:inherit;font-size:14px;font-weight:600;line-height:1.4;cursor:pointer;-webkit-tap-highlight-color:transparent}
.ui-btn-15 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-15 button:focus-visible{outline:2px solid #b766ef;outline-offset:5px}
.ui-btn-15 svg{flex-shrink:0}

.ui-btn-15 .plinth{max-width:100%;padding-bottom:6px;border-radius:12px;background:#4e356a;box-shadow:0 3px 0 #20122f1f}
.ui-btn-15 button{top:-1px;border:1px solid #d9b9f4;border-radius:11px;background:linear-gradient(#f5e9ff,#dcc1f1);color:#4b2e64;box-shadow:inset 0 2px 0 #fff9;transition:transform .12s}
.ui-btn-15 kbd{font-family:inherit;font-size:12px;color:#82618e;border:1px solid #b395c266;border-radius:4px;padding:1px 4px}
.ui-btn-15 button:is(:hover,:focus-visible):enabled{transform:translateY(2px)}
.ui-btn-15 button:active:enabled{transform:translateY(6px);background:#dcc1f1}

.ui-btn-15 kbd{flex:none} .ui-btn-15 .plinth{box-shadow:0 5px 12px #20122f24} .ui-btn-15 button:focus-visible{outline-offset:8px} .ui-btn-15 button:active:enabled kbd{background:#ffffff70;color:#4b2e64}
.ui-btn-15 button{overflow-wrap:anywhere} .ui-btn-15 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-15 *,.ui-btn-15 *::before,.ui-btn-15 *::after{animation:none!important;transition:none!important}
  .ui-btn-15 button,.ui-btn-15 button *,.ui-btn-15 button::before,.ui-btn-15 button::after{transform:none!important}
  
}
@media(prefers-reduced-motion:reduce){.ui-btn-15,.ui-btn-15::before,.ui-btn-15::after,.ui-btn-15 *,.ui-btn-15 *::before,.ui-btn-15 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
