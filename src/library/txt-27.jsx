// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function InkedContour({ title = '给热爱一点颜色', dark = true, replay = 0 } = {}) {

  return <div key={replay} className="ui-txt-27 grid place-items-center w-full h-full" style={{ '--sl-ink': dark ? 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,#fff5ff)' : 'color-mix(in srgb,var(--color-6,#430FC9) 18%,#30203f)', '--sl-light': dark ? 'var(--color-1,#FCAEFB)' : 'color-mix(in srgb,var(--color-6,#430FC9) 60%,#30203f)', '--sl-accent': dark ? 'color-mix(in srgb,var(--color-3,#C481FB) 70%,#fff5ff)' : 'color-mix(in srgb,var(--color-4,#A54BF8) 65%,#30203f)', '--sl-muted': dark ? '#d1bddb' : '#6d577a', '--sl-paper': dark ? '#30203f' : '#fff8ff' }}>
    <div className="sl-composition"><div className="sl-inkwell"><h2>{title}</h2><h2 data-sl-motion className="sl-fill" aria-hidden="true">{title}</h2></div><p className="sl-note">从轮廓，到鲜明。</p></div>
    <style>{`
.ui-txt-27{--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-3,#C481FB);--sl-deep:var(--color-6,#430FC9);position:relative;min-width:0;padding:18px;box-sizing:border-box;color:var(--sl-ink);font-family:ui-sans-serif,system-ui,sans-serif}
.ui-txt-27 *,.ui-txt-27 *::before,.ui-txt-27 *::after{box-sizing:border-box}
.ui-txt-27 h2,.ui-txt-27 p{margin:0}
.ui-txt-27 h2{font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5;overflow-wrap:anywhere;text-wrap:balance}
.ui-txt-27 .sl-composition{width:100%;max-width:360px;text-align:center;min-width:0}
.ui-txt-27 .sl-note{margin-top:16px;font-size:10px;letter-spacing:.15em;color:var(--sl-muted);line-height:1.7}
.ui-txt-27 :focus-visible{outline:2px solid var(--sl-accent);outline-offset:7px}
.ui-txt-27 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-txt-27 .sl-inkwell{position:relative}
.ui-txt-27 h2{color:transparent;-webkit-text-stroke:1px var(--sl-accent)}
.ui-txt-27 .sl-fill{position:absolute;inset:0;color:var(--sl-light);-webkit-text-stroke:0;animation:sl-txt-27-ink 1.25s .15s cubic-bezier(.4,0,.2,1) both}
@keyframes sl-txt-27-ink{from{clip-path:inset(100% 0 0 0)}to{clip-path:inset(0)}}
.ui-txt-27 h2{line-height:1.7;font-weight:700} .ui-txt-27 .sl-fill{color:var(--sl-ink);animation-duration:1s} .ui-txt-27 .sl-inkwell{padding:3px 0} .ui-txt-27 .sl-fill{padding:3px 0}
@media(prefers-reduced-motion:reduce){
.ui-txt-27,.ui-txt-27 *,.ui-txt-27 *::before,.ui-txt-27 *::after{animation:none!important;transition:none!important}
.ui-txt-27 [data-sl-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}

}
@media(prefers-reduced-motion:reduce){.ui-txt-27,.ui-txt-27::before,.ui-txt-27::after,.ui-txt-27 *,.ui-txt-27 *::before,.ui-txt-27 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
