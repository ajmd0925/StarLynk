// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function PixelAdvance({ children = '进入像素世界', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-32 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} onClick={onClick}>
      <span className="sl-pixels" aria-hidden="true">{[0,1,2,3,4,5,6,7,8].map(i=><i key={i} style={{'--step':i}}/>)}</span><span>{children}</span><span aria-hidden="true">▸</span>
    </button>
    
    <style>{`
.ui-btn-32 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-32 *,.ui-btn-32 *::before,.ui-btn-32 *::after{box-sizing:border-box}
.ui-btn-32 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-32 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-32 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-32 svg{flex-shrink:0;overflow:visible}
.ui-btn-32 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-32 button{border-radius:0;isolation:isolate;overflow:hidden;background:var(--sl-deep);color:white;box-shadow:4px 0 0 -1px var(--sl-deep),-4px 0 0 -1px var(--sl-deep)}
.ui-btn-32 .sl-pixels{position:absolute;inset:0;z-index:-1;display:flex;gap:2px}
.ui-btn-32 .sl-pixels i{flex:1;background:color-mix(in srgb,var(--sl-accent) 38%,var(--sl-deep));clip-path:inset(100% 0 0);transition:clip-path .22s steps(4);transition-delay:calc(var(--step)*25ms)}
.ui-btn-32 button:is(:hover,:focus-visible):enabled i{clip-path:inset(0 0 0)}
.ui-btn-32 button:active:enabled{color:var(--sl-light)}

.ui-btn-32 button{border-top:1px solid color-mix(in srgb,var(--sl-light) 35%,transparent);border-bottom:1px solid #0003} .ui-btn-32 .sl-pixels{pointer-events:none} .ui-btn-32 button:active:enabled{box-shadow:2px 0 0 -1px var(--sl-deep),-2px 0 0 -1px var(--sl-deep)}
.ui-btn-32 button{overflow-wrap:anywhere} .ui-btn-32 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-32,.ui-btn-32::before,.ui-btn-32::after,.ui-btn-32 *,.ui-btn-32 *::before,.ui-btn-32 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-32 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-32,.ui-btn-32::before,.ui-btn-32::after,.ui-btn-32 *,.ui-btn-32 *::before,.ui-btn-32 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
