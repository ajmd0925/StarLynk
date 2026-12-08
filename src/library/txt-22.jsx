// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function ConcertinaVerse({ title = '把想象轻轻展开', dark = true, replay = 0 } = {}) {

  return <div key={replay} className="ui-txt-22 grid place-items-center w-full h-full" style={{ '--sl-ink': dark ? 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,#fff5ff)' : 'color-mix(in srgb,var(--color-6,#430FC9) 18%,#30203f)', '--sl-light': dark ? 'var(--color-1,#FCAEFB)' : 'color-mix(in srgb,var(--color-6,#430FC9) 60%,#30203f)', '--sl-accent': dark ? 'color-mix(in srgb,var(--color-3,#C481FB) 70%,#fff5ff)' : 'color-mix(in srgb,var(--color-4,#A54BF8) 65%,#30203f)', '--sl-muted': dark ? '#d1bddb' : '#6d577a', '--sl-paper': dark ? '#30203f' : '#fff8ff' }}>
    <div className="sl-composition"><h2 aria-label={title}>{Array.from(title).map((char, i) => <span className="sl-fold" key={i}><span data-sl-motion aria-hidden="true" style={{ animationDelay: `${Math.min(600, i * 80)}ms`, transformOrigin: i % 2 ? 'right center' : 'left center' }}>{char}</span></span>)}</h2><p className="sl-note">一折一页 · 写下新的可能</p></div>
    <style>{`
.ui-txt-22{--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-3,#C481FB);--sl-deep:var(--color-6,#430FC9);position:relative;min-width:0;padding:18px;box-sizing:border-box;color:var(--sl-ink);font-family:ui-sans-serif,system-ui,sans-serif}
.ui-txt-22 *,.ui-txt-22 *::before,.ui-txt-22 *::after{box-sizing:border-box}
.ui-txt-22 h2,.ui-txt-22 p{margin:0}
.ui-txt-22 h2{font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5;overflow-wrap:anywhere;text-wrap:balance}
.ui-txt-22 .sl-composition{width:100%;max-width:360px;text-align:center;min-width:0}
.ui-txt-22 .sl-note{margin-top:16px;font-size:10px;letter-spacing:.15em;color:var(--sl-muted);line-height:1.7}
.ui-txt-22 :focus-visible{outline:2px solid var(--sl-accent);outline-offset:7px}
.ui-txt-22 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-txt-22 h2{perspective:600px}
.ui-txt-22 .sl-fold{display:inline-block;border-bottom:1px solid color-mix(in srgb,var(--sl-accent) 35%,transparent);padding:4px 1px}
.ui-txt-22 .sl-fold>span{display:inline-block;opacity:0;animation:sl-txt-22-open .75s cubic-bezier(.2,.8,.2,1) both;backface-visibility:hidden}
@keyframes sl-txt-22-open{from{opacity:0;transform:rotateY(85deg)}to{opacity:1;transform:rotateY(0)}}
.ui-txt-22 .sl-fold{padding:5px 2px;border-bottom-color:var(--sl-accent)} .ui-txt-22 .sl-fold>span{animation-duration:.65s}
@media(prefers-reduced-motion:reduce){
.ui-txt-22,.ui-txt-22 *,.ui-txt-22 *::before,.ui-txt-22 *::after{animation:none!important;transition:none!important}
.ui-txt-22 [data-sl-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}

}
@media(prefers-reduced-motion:reduce){.ui-txt-22,.ui-txt-22::before,.ui-txt-22::after,.ui-txt-22 *,.ui-txt-22 *::before,.ui-txt-22 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
