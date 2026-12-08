// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function HorizonPhrase({ title = '让新的可能升起', dark = true, replay = 0 } = {}) {

  return <div key={replay} className="ui-txt-46 grid place-items-center w-full h-full" style={{ '--sl-ink': dark ? 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,#fff5ff)' : 'color-mix(in srgb,var(--color-6,#430FC9) 18%,#30203f)', '--sl-light': dark ? 'var(--color-1,#FCAEFB)' : 'color-mix(in srgb,var(--color-6,#430FC9) 60%,#30203f)', '--sl-accent': dark ? 'color-mix(in srgb,var(--color-3,#C481FB) 70%,#fff5ff)' : 'color-mix(in srgb,var(--color-4,#A54BF8) 65%,#30203f)', '--sl-muted': dark ? '#d1bddb' : '#6d577a', '--sl-paper': dark ? '#30203f' : '#fff8ff' }}>
    <div className="sl-composition"><div className="sl-horizon"><h2 data-sl-motion>{title}</h2></div><span className="sl-coordinate" aria-hidden="true">此刻为起点 / 方向由你</span></div>
    <style>{`
.ui-txt-46{--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-3,#C481FB);--sl-deep:var(--color-6,#430FC9);position:relative;min-width:0;padding:18px;box-sizing:border-box;color:var(--sl-ink);font-family:ui-sans-serif,system-ui,sans-serif}
.ui-txt-46 *,.ui-txt-46 *::before,.ui-txt-46 *::after{box-sizing:border-box}
.ui-txt-46 h2,.ui-txt-46 p{margin:0}
.ui-txt-46 h2{font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5;overflow-wrap:anywhere;text-wrap:balance}
.ui-txt-46 .sl-composition{width:100%;max-width:360px;text-align:center;min-width:0}
.ui-txt-46 .sl-note{margin-top:16px;font-size:10px;letter-spacing:.15em;color:var(--sl-muted);line-height:1.7}
.ui-txt-46 :focus-visible{outline:2px solid var(--sl-accent);outline-offset:7px}
.ui-txt-46 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-txt-46 .sl-horizon{perspective:500px;border-bottom:1px solid var(--sl-accent);padding-bottom:18px}
.ui-txt-46 h2{transform-origin:center bottom;animation:sl-txt-46-rise 1.15s cubic-bezier(.2,.8,.2,1) both}
.ui-txt-46 .sl-coordinate{display:block;font-size:9px;letter-spacing:.2em;color:var(--sl-muted);margin-top:17px}
@keyframes sl-txt-46-rise{from{opacity:0;transform:rotateX(55deg) translateY(14px);filter:blur(3px)}to{opacity:1;transform:rotateX(0) translateY(0);filter:blur(0)}}
.ui-txt-46 .sl-horizon{padding-bottom:14px} .ui-txt-46 .sl-coordinate{font-size:11px;letter-spacing:.1em;line-height:1.8} .ui-txt-46 h2{animation-duration:.85s}
@media(prefers-reduced-motion:reduce){
.ui-txt-46,.ui-txt-46 *,.ui-txt-46 *::before,.ui-txt-46 *::after{animation:none!important;transition:none!important}
.ui-txt-46 [data-sl-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}

}
@media(prefers-reduced-motion:reduce){.ui-txt-46,.ui-txt-46::before,.ui-txt-46::after,.ui-txt-46 *,.ui-txt-46 *::before,.ui-txt-46 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
