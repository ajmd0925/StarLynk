// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function WrittenUnderline({ title = '认真对待每一份喜欢', dark = true, replay = 0 } = {}) {

  return <div key={replay} className="ui-txt-44 grid place-items-center w-full h-full" style={{ '--sl-ink': dark ? 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,#fff5ff)' : 'color-mix(in srgb,var(--color-6,#430FC9) 18%,#30203f)', '--sl-light': dark ? 'var(--color-1,#FCAEFB)' : 'color-mix(in srgb,var(--color-6,#430FC9) 60%,#30203f)', '--sl-accent': dark ? 'color-mix(in srgb,var(--color-3,#C481FB) 70%,#fff5ff)' : 'color-mix(in srgb,var(--color-4,#A54BF8) 65%,#30203f)', '--sl-muted': dark ? '#d1bddb' : '#6d577a', '--sl-paper': dark ? '#30203f' : '#fff8ff' }}>
    <div className="sl-composition"><div className="sl-handline"><h2 data-sl-motion>{title}</h2><svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M5 13Q82 2 150 10T295 6"/></svg></div><p className="sl-note">重点不多，喜欢算一个。</p></div>
    <style>{`
.ui-txt-44{--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-3,#C481FB);--sl-deep:var(--color-6,#430FC9);position:relative;min-width:0;padding:18px;box-sizing:border-box;color:var(--sl-ink);font-family:ui-sans-serif,system-ui,sans-serif}
.ui-txt-44 *,.ui-txt-44 *::before,.ui-txt-44 *::after{box-sizing:border-box}
.ui-txt-44 h2,.ui-txt-44 p{margin:0}
.ui-txt-44 h2{font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5;overflow-wrap:anywhere;text-wrap:balance}
.ui-txt-44 .sl-composition{width:100%;max-width:360px;text-align:center;min-width:0}
.ui-txt-44 .sl-note{margin-top:16px;font-size:10px;letter-spacing:.15em;color:var(--sl-muted);line-height:1.7}
.ui-txt-44 :focus-visible{outline:2px solid var(--sl-accent);outline-offset:7px}
.ui-txt-44 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-txt-44 .sl-handline{position:relative;padding-bottom:16px}
.ui-txt-44 h2{font-family:ui-serif,'Songti SC',serif;font-weight:550;animation:sl-txt-44-show .6s ease both}
.ui-txt-44 svg{position:absolute;width:100%;height:17px;left:0;bottom:0;overflow:visible}
.ui-txt-44 path{fill:none;stroke:var(--sl-accent);stroke-width:2;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;animation:sl-txt-44-write .9s .45s ease-out both}
@keyframes sl-txt-44-show{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}
@keyframes sl-txt-44-write{to{stroke-dashoffset:0}}
.ui-txt-44 .sl-handline{padding-bottom:20px} .ui-txt-44 svg{height:14px} .ui-txt-44 path{stroke-width:1.8} .ui-txt-44 h2{line-height:1.7}
@media(prefers-reduced-motion:reduce){
.ui-txt-44,.ui-txt-44 *,.ui-txt-44 *::before,.ui-txt-44 *::after{animation:none!important;transition:none!important}
.ui-txt-44 [data-sl-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}
.ui-txt-44 path{stroke-dashoffset:0}
}
@media(prefers-reduced-motion:reduce){.ui-txt-44,.ui-txt-44::before,.ui-txt-44::after,.ui-txt-44 *,.ui-txt-44 *::before,.ui-txt-44 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
