// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function PaletteFan({ children = '拾取好心情', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-48 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} onClick={onClick}>
      <span className="sl-swatches" aria-hidden="true"><i data-motion=""/><i data-motion=""/><i data-motion=""/></span><span>{children}</span>
    </button>
    
    <style>{`
.ui-btn-48 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-48 *,.ui-btn-48 *::before,.ui-btn-48 *::after{box-sizing:border-box}
.ui-btn-48 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-48 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-48 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-48 svg{flex-shrink:0;overflow:visible}
.ui-btn-48 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-48 button{border-radius:99px;border-color:color-mix(in srgb,var(--sl-accent) 25%,transparent);gap:18px}
.ui-btn-48 .sl-swatches{position:relative;display:block;width:36px;height:28px}
.ui-btn-48 .sl-swatches i{position:absolute;top:3px;left:0;width:22px;height:22px;border:2px solid var(--sl-paper);border-radius:50%;background:var(--sl-light);transition:transform .35s}
.ui-btn-48 .sl-swatches i:nth-child(2){left:8px;background:var(--sl-accent)}
.ui-btn-48 .sl-swatches i:nth-child(3){left:16px;background:var(--sl-deep)}
.ui-btn-48 button:is(:hover,:focus-visible):enabled i:nth-child(1){transform:translate(-5px,-5px)}
.ui-btn-48 button:is(:hover,:focus-visible):enabled i:nth-child(2){transform:translateY(-10px)}
.ui-btn-48 button:is(:hover,:focus-visible):enabled i:nth-child(3){transform:translate(5px,-5px)}
.ui-btn-48 button:active:enabled{background:color-mix(in srgb,var(--sl-light) 20%,var(--sl-paper))}

.ui-btn-48 .sl-swatches{flex:none} .ui-btn-48 button{transition:border-color .25s,background .25s} .ui-btn-48 button:is(:hover,:focus-visible):enabled{border-color:var(--sl-accent)}
.ui-btn-48 button{overflow-wrap:anywhere} .ui-btn-48 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-48,.ui-btn-48::before,.ui-btn-48::after,.ui-btn-48 *,.ui-btn-48 *::before,.ui-btn-48 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-48 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-48,.ui-btn-48::before,.ui-btn-48::after,.ui-btn-48 *,.ui-btn-48 *::before,.ui-btn-48 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
