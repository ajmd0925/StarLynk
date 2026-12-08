// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function CrystalRefraction({ children = '拾一束晶光', onClick = undefined, disabled = false, dark = false } = {}) {

  return <div className="ui-btn-41 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} onClick={onClick}>
      <span>{children}</span><span className="sl-crystal" aria-hidden="true">◇</span>
    </button>
    
    <style>{`
.ui-btn-41 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-41 *,.ui-btn-41 *::before,.ui-btn-41 *::after{box-sizing:border-box}
.ui-btn-41 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-41 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-41 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-41 svg{flex-shrink:0;overflow:visible}
.ui-btn-41 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-41 button{isolation:isolate;overflow:hidden;border-radius:3px 17px 3px 17px;border-color:color-mix(in srgb,var(--sl-accent) 45%,transparent);background:var(--sl-paper)}
.ui-btn-41 button::before,.ui-btn-41 button::after{content:'';position:absolute;inset:0;z-index:-1;transition:opacity .4s;background:linear-gradient(135deg,var(--sl-light),transparent);opacity:.45}
.ui-btn-41 button::before{clip-path:polygon(0 0,65% 0,20% 100%)}
.ui-btn-41 button::after{clip-path:polygon(65% 0,100% 100%,20% 100%);background:var(--sl-accent);opacity:.06}
.ui-btn-41 .sl-crystal{color:var(--sl-accent);font-size:25px;font-weight:400}
.ui-btn-41 button:is(:hover,:focus-visible):enabled::before{opacity:.08}
.ui-btn-41 button:is(:hover,:focus-visible):enabled::after{opacity:.23}
.ui-btn-41 button:active:enabled{border-color:var(--sl-deep)}

.ui-btn-41 button{box-shadow:inset 0 1px 0 #ffffff40;transition:border-color .25s} .ui-btn-41 .sl-crystal{flex:none;text-shadow:0 1px 0 #fff5} .ui-btn-41 button:is(:hover,:focus-visible):enabled{border-color:var(--sl-accent)}
.ui-btn-41 button{overflow-wrap:anywhere} .ui-btn-41 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-41,.ui-btn-41::before,.ui-btn-41::after,.ui-btn-41 *,.ui-btn-41 *::before,.ui-btn-41 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-41 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-41,.ui-btn-41::before,.ui-btn-41::after,.ui-btn-41 *,.ui-btn-41 *::before,.ui-btn-41 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
