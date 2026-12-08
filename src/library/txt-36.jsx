// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function PrismaticSentence({ title = '收藏一片好心情', dark = true } = {}) {

  return <div className="ui-txt-36 grid place-items-center w-full h-full" style={{ '--sl-ink': dark ? 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,#fff5ff)' : 'color-mix(in srgb,var(--color-6,#430FC9) 18%,#30203f)', '--sl-light': dark ? 'var(--color-1,#FCAEFB)' : 'color-mix(in srgb,var(--color-6,#430FC9) 60%,#30203f)', '--sl-accent': dark ? 'color-mix(in srgb,var(--color-3,#C481FB) 70%,#fff5ff)' : 'color-mix(in srgb,var(--color-4,#A54BF8) 65%,#30203f)', '--sl-muted': dark ? '#d1bddb' : '#6d577a', '--sl-paper': dark ? '#30203f' : '#fff8ff' }}>
    <div className="sl-composition" tabIndex={0} aria-label="聚焦查看文字折彩"><span className="sl-kicker">今日金句</span><h2>{title}</h2><span className="sl-rule" aria-hidden="true"/><p className="sl-note">轻轻掠过，颜色便有了层次。</p></div>
    <style>{`
.ui-txt-36{--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-3,#C481FB);--sl-deep:var(--color-6,#430FC9);position:relative;min-width:0;padding:18px;box-sizing:border-box;color:var(--sl-ink);font-family:ui-sans-serif,system-ui,sans-serif}
.ui-txt-36 *,.ui-txt-36 *::before,.ui-txt-36 *::after{box-sizing:border-box}
.ui-txt-36 h2,.ui-txt-36 p{margin:0}
.ui-txt-36 h2{font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5;overflow-wrap:anywhere;text-wrap:balance}
.ui-txt-36 .sl-composition{width:100%;max-width:360px;text-align:center;min-width:0}
.ui-txt-36 .sl-note{margin-top:16px;font-size:10px;letter-spacing:.15em;color:var(--sl-muted);line-height:1.7}
.ui-txt-36 :focus-visible{outline:2px solid var(--sl-accent);outline-offset:7px}
.ui-txt-36 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-txt-36 .sl-kicker{display:block;text-align:left;font-size:9px;letter-spacing:.25em;color:var(--sl-muted);margin-bottom:13px}
.ui-txt-36 h2{text-align:left;color:transparent;background:linear-gradient(100deg,var(--sl-light),var(--sl-accent) 25%,var(--sl-ink) 45%,var(--sl-accent) 65%,var(--sl-light));background-size:200% 100%;background-clip:text;-webkit-background-clip:text;transition:background-position .8s ease}
.ui-txt-36 .sl-composition:is(:hover,:focus-visible) h2{background-position:100% 0}
.ui-txt-36 .sl-rule{display:block;height:1px;margin-top:17px;background:linear-gradient(90deg,var(--sl-accent),transparent);width:70%}
.ui-txt-36 .sl-note{text-align:left}
.ui-txt-36 .sl-kicker{font-size:11px;letter-spacing:.16em} .ui-txt-36 h2{line-height:1.65} .ui-txt-36 .sl-rule{width:85%;opacity:.7}
@media(prefers-reduced-motion:reduce){
.ui-txt-36,.ui-txt-36 *,.ui-txt-36 *::before,.ui-txt-36 *::after{animation:none!important;transition:none!important}
.ui-txt-36 [data-sl-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}

}
@media(prefers-reduced-motion:reduce){.ui-txt-36,.ui-txt-36::before,.ui-txt-36::after,.ui-txt-36 *,.ui-txt-36 *::before,.ui-txt-36 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
