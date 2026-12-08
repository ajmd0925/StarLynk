// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function MistImprint({ title = '让灵感逐渐清晰', dark = true, replay = 0 } = {}) {

  return <div key={replay} className="ui-txt-21 grid place-items-center w-full h-full" style={{ '--sl-ink': dark ? 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,#fff5ff)' : 'color-mix(in srgb,var(--color-6,#430FC9) 18%,#30203f)', '--sl-light': dark ? 'var(--color-1,#FCAEFB)' : 'color-mix(in srgb,var(--color-6,#430FC9) 60%,#30203f)', '--sl-accent': dark ? 'color-mix(in srgb,var(--color-3,#C481FB) 70%,#fff5ff)' : 'color-mix(in srgb,var(--color-4,#A54BF8) 65%,#30203f)', '--sl-muted': dark ? '#d1bddb' : '#6d577a', '--sl-paper': dark ? '#30203f' : '#fff8ff' }}>
    <div className="sl-composition"><span className="sl-index" aria-hidden="true">01 / 显影</span><h2 aria-label={title}>{Array.from(title).map((char, i) => <span data-sl-motion aria-hidden="true" key={i} style={{ animationDelay: `${Math.min(600, i * 70)}ms` }}>{char}</span>)}</h2><p className="sl-note">从朦胧，到恰到好处。</p></div>
    <style>{`
.ui-txt-21{--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-3,#C481FB);--sl-deep:var(--color-6,#430FC9);position:relative;min-width:0;padding:18px;box-sizing:border-box;color:var(--sl-ink);font-family:ui-sans-serif,system-ui,sans-serif}
.ui-txt-21 *,.ui-txt-21 *::before,.ui-txt-21 *::after{box-sizing:border-box}
.ui-txt-21 h2,.ui-txt-21 p{margin:0}
.ui-txt-21 h2{font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5;overflow-wrap:anywhere;text-wrap:balance}
.ui-txt-21 .sl-composition{width:100%;max-width:360px;text-align:center;min-width:0}
.ui-txt-21 .sl-note{margin-top:16px;font-size:10px;letter-spacing:.15em;color:var(--sl-muted);line-height:1.7}
.ui-txt-21 :focus-visible{outline:2px solid var(--sl-accent);outline-offset:7px}
.ui-txt-21 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-txt-21 .sl-index{display:block;color:var(--sl-accent);font-size:9px;letter-spacing:.2em;margin-bottom:19px}
.ui-txt-21 h2 span{display:inline-block;white-space:pre;opacity:0;filter:blur(10px);animation:sl-txt-21-reveal .8s ease-out both}
@keyframes sl-txt-21-reveal{from{opacity:0;filter:blur(10px);transform:translateY(6px)}to{opacity:1;filter:blur(0);transform:translateY(0)}}
.ui-txt-21 .sl-index{font-size:11px;letter-spacing:.14em} .ui-txt-21 h2 span{animation-duration:.65s;filter:blur(6px)}
@media(prefers-reduced-motion:reduce){
.ui-txt-21,.ui-txt-21 *,.ui-txt-21 *::before,.ui-txt-21 *::after{animation:none!important;transition:none!important}
.ui-txt-21 [data-sl-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}

}
@media(prefers-reduced-motion:reduce){.ui-txt-21,.ui-txt-21::before,.ui-txt-21::after,.ui-txt-21 *,.ui-txt-21 *::before,.ui-txt-21 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
