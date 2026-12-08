// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function UnsealedPhrase({ title = '答案就在热爱里', dark = true, replay = 0 } = {}) {

  return <div key={replay} className="ui-txt-45 grid place-items-center w-full h-full" style={{ '--sl-ink': dark ? 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,#fff5ff)' : 'color-mix(in srgb,var(--color-6,#430FC9) 18%,#30203f)', '--sl-light': dark ? 'var(--color-1,#FCAEFB)' : 'color-mix(in srgb,var(--color-6,#430FC9) 60%,#30203f)', '--sl-accent': dark ? 'color-mix(in srgb,var(--color-3,#C481FB) 70%,#fff5ff)' : 'color-mix(in srgb,var(--color-4,#A54BF8) 65%,#30203f)', '--sl-muted': dark ? '#d1bddb' : '#6d577a', '--sl-paper': dark ? '#30203f' : '#fff8ff' }}>
    <div className="sl-composition"><div className="sl-unseal"><h2 data-sl-motion>{title}</h2><span className="sl-cover" aria-hidden="true"/></div><p className="sl-note">拆开这一句，接住小惊喜。</p></div>
    <style>{`
.ui-txt-45{--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-3,#C481FB);--sl-deep:var(--color-6,#430FC9);position:relative;min-width:0;padding:18px;box-sizing:border-box;color:var(--sl-ink);font-family:ui-sans-serif,system-ui,sans-serif}
.ui-txt-45 *,.ui-txt-45 *::before,.ui-txt-45 *::after{box-sizing:border-box}
.ui-txt-45 h2,.ui-txt-45 p{margin:0}
.ui-txt-45 h2{font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5;overflow-wrap:anywhere;text-wrap:balance}
.ui-txt-45 .sl-composition{width:100%;max-width:360px;text-align:center;min-width:0}
.ui-txt-45 .sl-note{margin-top:16px;font-size:10px;letter-spacing:.15em;color:var(--sl-muted);line-height:1.7}
.ui-txt-45 :focus-visible{outline:2px solid var(--sl-accent);outline-offset:7px}
.ui-txt-45 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-txt-45 .sl-unseal{position:relative;overflow:hidden;padding:4px 7px}
.ui-txt-45 h2{animation:sl-txt-45-text .01s .45s both}
.ui-txt-45 .sl-cover{position:absolute;inset:0;background:var(--sl-accent);transform-origin:left;animation:sl-txt-45-peel 1.15s cubic-bezier(.65,0,.2,1) both}
@keyframes sl-txt-45-text{from{opacity:0}to{opacity:1}}
@keyframes sl-txt-45-peel{0%{transform:scaleX(0);transform-origin:left}40%,50%{transform:scaleX(1);transform-origin:left}51%{transform-origin:right}100%{transform:scaleX(0);transform-origin:right}}
.ui-txt-45 .sl-unseal{padding:6px 10px} .ui-txt-45 .sl-cover{border-radius:2px;background:linear-gradient(100deg,var(--sl-accent),var(--sl-light))} .ui-txt-45 h2{line-height:1.65}
@media(prefers-reduced-motion:reduce){
.ui-txt-45,.ui-txt-45 *,.ui-txt-45 *::before,.ui-txt-45 *::after{animation:none!important;transition:none!important}
.ui-txt-45 [data-sl-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}
.ui-txt-45 .sl-cover{display:none}
}
@media(prefers-reduced-motion:reduce){.ui-txt-45,.ui-txt-45::before,.ui-txt-45::after,.ui-txt-45 *,.ui-txt-45 *::before,.ui-txt-45 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
