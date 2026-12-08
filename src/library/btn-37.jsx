// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function ZipperMerge({ children = '把灵感合上', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-37 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} onClick={onClick}>
      <span>{children}</span><span className="sl-zip" aria-hidden="true"><i className="sl-teeth sl-upper" data-motion=""/><i className="sl-teeth sl-lower" data-motion=""/><i className="sl-pull" data-motion=""/></span>
    </button>
    
    <style>{`
.ui-btn-37 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-37 *,.ui-btn-37 *::before,.ui-btn-37 *::after{box-sizing:border-box}
.ui-btn-37 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-37 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-37 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-37 svg{flex-shrink:0;overflow:visible}
.ui-btn-37 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-37 button{padding-bottom:12px;min-height:62px;border-radius:8px;background:var(--sl-deep);color:white;overflow:hidden}
.ui-btn-37 .sl-zip{position:absolute;left:14px;right:14px;bottom:9px;height:12px}
.ui-btn-37 .sl-teeth{position:absolute;left:0;right:0;height:4px;background:repeating-linear-gradient(90deg,var(--sl-light) 0 3px,transparent 3px 8px);transition:transform .4s}
.ui-btn-37 .sl-upper{top:0}
.ui-btn-37 .sl-lower{bottom:0;background-position:4px 0}
.ui-btn-37 .sl-pull{position:absolute;left:0;top:1px;width:100%;height:10px;border:0 solid white;background:var(--sl-accent);border-radius:3px;transition:transform .5s}
.ui-btn-37 button:is(:hover,:focus-visible):enabled .sl-upper{transform:translateY(3px)}
.ui-btn-37 button:is(:hover,:focus-visible):enabled .sl-lower{transform:translateY(-3px)}

.ui-btn-37 .sl-pull{background:transparent} .ui-btn-37 .sl-pull::before{content:"";display:block;width:8px;height:10px;border:1px solid white;border-radius:3px;background:var(--sl-accent)} .ui-btn-37 button:is(:hover,:focus-visible):enabled .sl-pull{transform:translateX(calc(100% - 8px))}
.ui-btn-37 button{overflow-wrap:anywhere} .ui-btn-37 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-37,.ui-btn-37::before,.ui-btn-37::after,.ui-btn-37 *,.ui-btn-37 *::before,.ui-btn-37 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-37 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-37,.ui-btn-37::before,.ui-btn-37::after,.ui-btn-37 *,.ui-btn-37 *::before,.ui-btn-37 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
