// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function ThreePaneHeadline({ title = '留白也是答案', dark = true, replay = 0 } = {}) {

  return <div key={replay} className="ui-txt-25 grid place-items-center w-full h-full" style={{ '--sl-ink': dark ? 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,#fff5ff)' : 'color-mix(in srgb,var(--color-6,#430FC9) 18%,#30203f)', '--sl-light': dark ? 'var(--color-1,#FCAEFB)' : 'color-mix(in srgb,var(--color-6,#430FC9) 60%,#30203f)', '--sl-accent': dark ? 'color-mix(in srgb,var(--color-3,#C481FB) 70%,#fff5ff)' : 'color-mix(in srgb,var(--color-4,#A54BF8) 65%,#30203f)', '--sl-muted': dark ? '#d1bddb' : '#6d577a', '--sl-paper': dark ? '#30203f' : '#fff8ff' }}>
    <div className="sl-composition"><div className="sl-panels"><h2 className="sl-sr">{title}</h2>{[0, 1, 2].map(i => <div className="sl-pane" aria-hidden="true" key={i} style={{ clipPath: `inset(${i * 100 / 3}% 0 ${100 - (i + 1) * 100 / 3}% 0)` }}><span data-sl-motion style={{ animationDelay: `${i * 140}ms`, '--sl-from': i % 2 ? '18px' : '-18px' }}>{title}</span></div>)}</div><p className="sl-note">三道横帘，同一束灵感。</p></div>
    <style>{`
.ui-txt-25{--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-3,#C481FB);--sl-deep:var(--color-6,#430FC9);position:relative;min-width:0;padding:18px;box-sizing:border-box;color:var(--sl-ink);font-family:ui-sans-serif,system-ui,sans-serif}
.ui-txt-25 *,.ui-txt-25 *::before,.ui-txt-25 *::after{box-sizing:border-box}
.ui-txt-25 h2,.ui-txt-25 p{margin:0}
.ui-txt-25 h2{font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5;overflow-wrap:anywhere;text-wrap:balance}
.ui-txt-25 .sl-composition{width:100%;max-width:360px;text-align:center;min-width:0}
.ui-txt-25 .sl-note{margin-top:16px;font-size:10px;letter-spacing:.15em;color:var(--sl-muted);line-height:1.7}
.ui-txt-25 :focus-visible{outline:2px solid var(--sl-accent);outline-offset:7px}
.ui-txt-25 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-txt-25 .sl-panels{position:relative;font-size:clamp(25px,3.5vw,40px);line-height:1.6;font-weight:800;min-height:1.6em}
.ui-txt-25 .sl-pane{position:relative;width:100%}
.ui-txt-25 .sl-pane:nth-of-type(n+2){position:absolute;inset:0}
.ui-txt-25 .sl-pane span{display:block;animation:sl-txt-25-slide .85s cubic-bezier(.16,1,.3,1) both}
@keyframes sl-txt-25-slide{from{opacity:0;transform:translateX(var(--sl-from))}to{opacity:1;transform:translateX(0)}}
.ui-txt-25 .sl-panels{overflow-wrap:anywhere;line-height:1.7} .ui-txt-25 .sl-pane span{animation-duration:.7s}
@media(prefers-reduced-motion:reduce){
.ui-txt-25,.ui-txt-25 *,.ui-txt-25 *::before,.ui-txt-25 *::after{animation:none!important;transition:none!important}
.ui-txt-25 [data-sl-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}

}
@media(prefers-reduced-motion:reduce){.ui-txt-25,.ui-txt-25::before,.ui-txt-25::after,.ui-txt-25 *,.ui-txt-25 *::before,.ui-txt-25 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
