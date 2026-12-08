// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function CornerScope({ children = '聚焦此刻', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-25 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} onClick={onClick}>
      <span>{children}</span><span aria-hidden="true" className="sl-corners">{[0,1,2,3].map(i=><i key={i} data-motion=""/>)}</span>
    </button>
    
    <style>{`
.ui-btn-25 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-25 *,.ui-btn-25 *::before,.ui-btn-25 *::after{box-sizing:border-box}
.ui-btn-25 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-25 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-25 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-25 svg{flex-shrink:0;overflow:visible}
.ui-btn-25 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-25 button{background:transparent;border-radius:0;min-width:156px}
.ui-btn-25 .sl-corners{position:absolute;inset:0;pointer-events:none}
.ui-btn-25 .sl-corners i{position:absolute;width:12px;height:12px;border:solid var(--sl-accent);transition:transform .3s}
.ui-btn-25 .sl-corners i:nth-child(1){top:0;left:0;border-width:1px 0 0 1px;transform:translate(-6px,-6px)}
.ui-btn-25 .sl-corners i:nth-child(2){top:0;right:0;border-width:1px 1px 0 0;transform:translate(6px,-6px)}
.ui-btn-25 .sl-corners i:nth-child(3){bottom:0;left:0;border-width:0 0 1px 1px;transform:translate(-6px,6px)}
.ui-btn-25 .sl-corners i:nth-child(4){bottom:0;right:0;border-width:0 1px 1px 0;transform:translate(6px,6px)}
.ui-btn-25 button:is(:hover,:focus-visible):enabled i{transform:translate(0,0)}
.ui-btn-25 button:active:enabled{background:color-mix(in srgb,var(--sl-light) 20%,transparent)}

.ui-btn-25 button{transition:background .25s} .ui-btn-25 button:is(:hover,:focus-visible):enabled{background:color-mix(in srgb,var(--sl-light) 12%,transparent)} .ui-btn-25 .sl-corners{pointer-events:none}
.ui-btn-25 button{overflow-wrap:anywhere} .ui-btn-25 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-25,.ui-btn-25::before,.ui-btn-25::after,.ui-btn-25 *,.ui-btn-25 *::before,.ui-btn-25 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-25 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-25,.ui-btn-25::before,.ui-btn-25::after,.ui-btn-25 *,.ui-btn-25 *::before,.ui-btn-25 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
