// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function IrisOpening({ children = '打开新视野', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-26 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} onClick={onClick}>
      <span className="sl-iris" aria-hidden="true">{[0,1,2,3,4,5].map(i=><i key={i} style={{'--leaf':i}}/>)}</span><span>{children}</span>
    </button>
    
    <style>{`
.ui-btn-26 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-26 *,.ui-btn-26 *::before,.ui-btn-26 *::after{box-sizing:border-box}
.ui-btn-26 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-26 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-26 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-26 svg{flex-shrink:0;overflow:visible}
.ui-btn-26 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-26 button{background:var(--sl-deep);color:white;border-radius:99px;padding:6px 24px 6px 6px}
.ui-btn-26 .sl-iris{position:relative;width:38px;height:38px;border:1px solid var(--sl-light);border-radius:50%;overflow:hidden;background:var(--sl-light)}
.ui-btn-26 .sl-iris::after{content:'✦';position:absolute;inset:0;display:grid;place-items:center;color:var(--sl-deep);font-size:13px}
.ui-btn-26 .sl-iris i{position:absolute;z-index:1;left:17px;top:0;width:24px;height:27px;background:var(--sl-deep);border-left:1px solid var(--sl-accent);transform-origin:2px 19px;transform:rotate(calc(var(--leaf)*60deg));transition:transform .45s}
.ui-btn-26 button:is(:hover,:focus-visible):enabled i{transform:rotate(calc(var(--leaf)*60deg + 40deg)) translateY(-7px)}
.ui-btn-26 button:active:enabled .sl-iris{border-width:2px}
.ui-btn-26 button{transition:border-color .2s,box-shadow .2s} .ui-btn-26 button:is(:hover,:focus-visible):enabled{border-color:var(--sl-accent);box-shadow:0 4px 14px #21122f18}
.ui-btn-26 button{overflow-wrap:anywhere} .ui-btn-26 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){.ui-btn-26 .sl-iris i{transition:none}}

@media(prefers-reduced-motion:reduce){
  .ui-btn-26,.ui-btn-26::before,.ui-btn-26::after,.ui-btn-26 *,.ui-btn-26 *::before,.ui-btn-26 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-26 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-26,.ui-btn-26::before,.ui-btn-26::after,.ui-btn-26 *,.ui-btn-26 *::before,.ui-btn-26 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
