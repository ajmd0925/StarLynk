// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function FilmStill({ children = '定格这一帧', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-40 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} onClick={onClick}>
      <span className="sl-frame" aria-hidden="true"><span className="sl-strip" data-motion=""><i/><i/></span></span><span>{children}</span>
    </button>
    
    <style>{`
.ui-btn-40 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-40 *,.ui-btn-40 *::before,.ui-btn-40 *::after{box-sizing:border-box}
.ui-btn-40 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-40 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-40 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-40 svg{flex-shrink:0;overflow:visible}
.ui-btn-40 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-40 button{padding:12px 22px;min-height:64px;border-radius:3px;background:var(--sl-deep);color:white;overflow:hidden}
.ui-btn-40 button::before,.ui-btn-40 button::after{content:'';position:absolute;left:5px;right:5px;height:3px;background:repeating-linear-gradient(90deg,var(--sl-light) 0 5px,transparent 5px 11px);opacity:.7}
.ui-btn-40 button::before{top:4px}.ui-btn-40 button::after{bottom:4px}
.ui-btn-40 .sl-frame{display:block;width:32px;height:25px;overflow:hidden;border:1px solid var(--sl-light)}
.ui-btn-40 .sl-strip{display:flex;width:64px;height:100%;transition:transform .35s steps(1,end)}
.ui-btn-40 .sl-strip i{flex:0 0 32px;background:linear-gradient(145deg,transparent 45%,var(--sl-light) 46% 70%,transparent 71%),linear-gradient(35deg,var(--sl-accent) 50%,transparent 51%)}
.ui-btn-40 .sl-strip i:last-child{background:radial-gradient(circle at 65% 30%,var(--sl-light) 0 3px,transparent 4px),linear-gradient(20deg,var(--sl-accent) 45%,transparent 46%)}
.ui-btn-40 button:is(:hover,:focus-visible):enabled .sl-strip{transform:translateX(-32px)}

.ui-btn-40 .sl-frame{flex:none} .ui-btn-40 .sl-strip{transition:transform .28s steps(2,end)} .ui-btn-40 button:is(:hover,:focus-visible):enabled{border-color:var(--sl-light)}
.ui-btn-40 button{overflow-wrap:anywhere} .ui-btn-40 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-40,.ui-btn-40::before,.ui-btn-40::after,.ui-btn-40 *,.ui-btn-40 *::before,.ui-btn-40 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-40 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-40,.ui-btn-40::before,.ui-btn-40::after,.ui-btn-40 *,.ui-btn-40 *::before,.ui-btn-40 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
