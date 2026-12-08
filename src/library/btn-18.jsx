// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function LocalSpotlight({ children = '照见下一步', onClick = undefined, disabled = false, dark = false } = {}) {
  function move(event) {
    if (disabled || event.pointerType === 'touch' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--y', `${event.clientY - rect.top}px`);
  }
  function reset(event) {
    event.currentTarget.style.setProperty('--x', '50%');
    event.currentTarget.style.setProperty('--y', '50%');
  }
  return <div className="ui-btn-18" style={{ '--ink': dark ? '#f6ecff' : '#38204f', '--surface': dark ? '#39234f' : '#fffaff' }}>
    <button type="button" disabled={disabled} onClick={onClick} onPointerMove={move} onPointerLeave={reset} onBlur={reset}>
      <span>{children}</span><span className="spark" aria-hidden="true">✧</span>
    </button>
    <style>{`
.ui-btn-18{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-btn-18 *,.ui-btn-18 *::before,.ui-btn-18 *::after{box-sizing:border-box}
.ui-btn-18 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:48px;max-width:100%;padding:0 24px;border:0;font:inherit;font-size:14px;font-weight:600;line-height:1.4;cursor:pointer;-webkit-tap-highlight-color:transparent}
.ui-btn-18 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-18 button:focus-visible{outline:2px solid #b766ef;outline-offset:5px}
.ui-btn-18 svg{flex-shrink:0}

.ui-btn-18 button{isolation:isolate;overflow:hidden;border:1px solid #91609d;border-radius:13px;background:#342040;color:#f9ecff;--x:50%;--y:50%}
.ui-btn-18 button::before{content:'';position:absolute;z-index:-1;inset:0;opacity:0;background:radial-gradient(80px circle at var(--x) var(--y),#dca0dc88,transparent);transition:opacity .2s}
.ui-btn-18 button:is(:hover,:focus-visible):enabled::before{opacity:1}
.ui-btn-18 .spark{font-size:22px;color:#eabbea}
.ui-btn-18 button:active:enabled{border-color:#edc5f6}

.ui-btn-18 button{transition:border-color .2s,box-shadow .2s} .ui-btn-18 button:is(:hover,:focus-visible):enabled{border-color:#d6a7df;box-shadow:inset 0 1px 0 #ffffff12,0 4px 16px #34204030} .ui-btn-18 .spark{flex:none}
.ui-btn-18 button{overflow-wrap:anywhere} .ui-btn-18 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-18 *,.ui-btn-18 *::before,.ui-btn-18 *::after{animation:none!important;transition:none!important}
  .ui-btn-18 button,.ui-btn-18 button *,.ui-btn-18 button::before,.ui-btn-18 button::after{transform:none!important}
  .ui-btn-18 button::before{background:radial-gradient(80px circle at 50% 50%,#dca0dc88,transparent)}
}
@media(prefers-reduced-motion:reduce){.ui-btn-18,.ui-btn-18::before,.ui-btn-18::after,.ui-btn-18 *,.ui-btn-18 *::before,.ui-btn-18 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
