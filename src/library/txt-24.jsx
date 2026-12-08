// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function SteppedCadence({ title = '每一步都有回响', dark = true, replay = 0 } = {}) {

  return <div key={replay} className="ui-txt-24 grid place-items-center w-full h-full" style={{ '--sl-ink': dark ? 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,#fff5ff)' : 'color-mix(in srgb,var(--color-6,#430FC9) 18%,#30203f)', '--sl-light': dark ? 'var(--color-1,#FCAEFB)' : 'color-mix(in srgb,var(--color-6,#430FC9) 60%,#30203f)', '--sl-accent': dark ? 'color-mix(in srgb,var(--color-3,#C481FB) 70%,#fff5ff)' : 'color-mix(in srgb,var(--color-4,#A54BF8) 65%,#30203f)', '--sl-muted': dark ? '#d1bddb' : '#6d577a', '--sl-paper': dark ? '#30203f' : '#fff8ff' }}>
    <div className="sl-composition"><h2 aria-label={title}>{Array.from(title).map((char, i) => <span aria-hidden="true" className="sl-step" key={i} style={{ marginTop: `${(i % 3) * 5}px` }}><span data-sl-motion style={{ animationDelay: `${Math.min(600, i * 85)}ms` }}>{char}</span><i /></span>)}</h2><p className="sl-note">沿着节拍，找到自己的位置。</p></div>
    <style>{`
.ui-txt-24{--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-3,#C481FB);--sl-deep:var(--color-6,#430FC9);position:relative;min-width:0;padding:18px;box-sizing:border-box;color:var(--sl-ink);font-family:ui-sans-serif,system-ui,sans-serif}
.ui-txt-24 *,.ui-txt-24 *::before,.ui-txt-24 *::after{box-sizing:border-box}
.ui-txt-24 h2,.ui-txt-24 p{margin:0}
.ui-txt-24 h2{font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5;overflow-wrap:anywhere;text-wrap:balance}
.ui-txt-24 .sl-composition{width:100%;max-width:360px;text-align:center;min-width:0}
.ui-txt-24 .sl-note{margin-top:16px;font-size:10px;letter-spacing:.15em;color:var(--sl-muted);line-height:1.7}
.ui-txt-24 :focus-visible{outline:2px solid var(--sl-accent);outline-offset:7px}
.ui-txt-24 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-txt-24 h2{display:flex;justify-content:center;flex-wrap:wrap;align-items:flex-start;gap:3px}
.ui-txt-24 .sl-step{display:inline-flex;flex-direction:column;align-items:center}
.ui-txt-24 .sl-step>span{display:block;animation:sl-txt-24-land .7s cubic-bezier(.2,.7,.25,1) both}
.ui-txt-24 .sl-step i{width:70%;height:2px;margin-top:5px;background:var(--sl-accent);opacity:.5}
@keyframes sl-txt-24-land{0%{opacity:0;transform:translateY(-16px)}65%{opacity:1;transform:translateY(4px)}100%{opacity:1;transform:translateY(0)}}
.ui-txt-24 .sl-step{padding-bottom:3px} .ui-txt-24 .sl-step i{opacity:.75;width:55%;height:1px} .ui-txt-24 .sl-step>span{animation-duration:.55s}
@media(prefers-reduced-motion:reduce){
.ui-txt-24,.ui-txt-24 *,.ui-txt-24 *::before,.ui-txt-24 *::after{animation:none!important;transition:none!important}
.ui-txt-24 [data-sl-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}

}
@media(prefers-reduced-motion:reduce){.ui-txt-24,.ui-txt-24::before,.ui-txt-24::after,.ui-txt-24 *,.ui-txt-24 *::before,.ui-txt-24 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
