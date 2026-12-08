// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function DiagonalGleam({ title = '把日常擦亮', dark = true } = {}) {

  return <div className="ui-txt-35 grid place-items-center w-full h-full" style={{ '--sl-ink': dark ? 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,#fff5ff)' : 'color-mix(in srgb,var(--color-6,#430FC9) 18%,#30203f)', '--sl-light': dark ? 'var(--color-1,#FCAEFB)' : 'color-mix(in srgb,var(--color-6,#430FC9) 60%,#30203f)', '--sl-accent': dark ? 'color-mix(in srgb,var(--color-3,#C481FB) 70%,#fff5ff)' : 'color-mix(in srgb,var(--color-4,#A54BF8) 65%,#30203f)', '--sl-muted': dark ? '#d1bddb' : '#6d577a', '--sl-paper': dark ? '#30203f' : '#fff8ff' }}>
    <div className="sl-composition" tabIndex={0} aria-label="聚焦查看文字斜光"><h2>{title}</h2><p className="sl-note">悬停或聚焦 · 让一束光经过</p></div>
    <style>{`
.ui-txt-35{--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-3,#C481FB);--sl-deep:var(--color-6,#430FC9);position:relative;min-width:0;padding:18px;box-sizing:border-box;color:var(--sl-ink);font-family:ui-sans-serif,system-ui,sans-serif}
.ui-txt-35 *,.ui-txt-35 *::before,.ui-txt-35 *::after{box-sizing:border-box}
.ui-txt-35 h2,.ui-txt-35 p{margin:0}
.ui-txt-35 h2{font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5;overflow-wrap:anywhere;text-wrap:balance}
.ui-txt-35 .sl-composition{width:100%;max-width:360px;text-align:center;min-width:0}
.ui-txt-35 .sl-note{margin-top:16px;font-size:10px;letter-spacing:.15em;color:var(--sl-muted);line-height:1.7}
.ui-txt-35 :focus-visible{outline:2px solid var(--sl-accent);outline-offset:7px}
.ui-txt-35 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-txt-35 h2{display:inline-block;color:transparent;background:linear-gradient(115deg,var(--sl-ink) 0 37%,var(--sl-accent) 43%,var(--sl-light) 48%,var(--sl-ink) 55% 100%);background-size:300% 100%;background-position:100% 0;background-clip:text;-webkit-background-clip:text;transition:background-position .9s cubic-bezier(.2,.6,.3,1)}
.ui-txt-35 .sl-composition:is(:hover,:focus-visible) h2{background-position:0 0}
.ui-txt-35 h2{padding:3px 0;line-height:1.6} .ui-txt-35 .sl-note{font-size:11px;letter-spacing:.08em}
@media(prefers-reduced-motion:reduce){
.ui-txt-35,.ui-txt-35 *,.ui-txt-35 *::before,.ui-txt-35 *::after{animation:none!important;transition:none!important}
.ui-txt-35 [data-sl-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}

}
@media(prefers-reduced-motion:reduce){.ui-txt-35,.ui-txt-35::before,.ui-txt-35::after,.ui-txt-35 *,.ui-txt-35 *::before,.ui-txt-35 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
