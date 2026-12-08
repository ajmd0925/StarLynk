// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function ConstellationSentence({ title = '灵感终于连成句', dark = true, replay = 0 } = {}) {

  return <div key={replay} className="ui-txt-48 grid place-items-center w-full h-full" style={{ '--sl-ink': dark ? 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,#fff5ff)' : 'color-mix(in srgb,var(--color-6,#430FC9) 18%,#30203f)', '--sl-light': dark ? 'var(--color-1,#FCAEFB)' : 'color-mix(in srgb,var(--color-6,#430FC9) 60%,#30203f)', '--sl-accent': dark ? 'color-mix(in srgb,var(--color-3,#C481FB) 70%,#fff5ff)' : 'color-mix(in srgb,var(--color-4,#A54BF8) 65%,#30203f)', '--sl-muted': dark ? '#d1bddb' : '#6d577a', '--sl-paper': dark ? '#30203f' : '#fff8ff' }}>
    <div className="sl-composition"><h2 aria-label={title}>{Array.from(title).map((char, i) => <span data-sl-motion aria-hidden="true" key={i} style={{ '--sl-x': `${Math.cos(i * 2.4) * 18}px`, '--sl-y': `${Math.sin(i * 2.4) * 18}px`, '--sl-r': `${i % 2 ? 12 : -12}deg`, animationDelay: `${Math.min(600, i * 65)}ms` }}>{char}</span>)}</h2><div className="sl-asterism" aria-hidden="true"><i/><span/><i/><span/><i/></div><p className="sl-note">散落的念头，也有相连的轨迹。</p></div>
    <style>{`
.ui-txt-48{--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-3,#C481FB);--sl-deep:var(--color-6,#430FC9);position:relative;min-width:0;padding:18px;box-sizing:border-box;color:var(--sl-ink);font-family:ui-sans-serif,system-ui,sans-serif}
.ui-txt-48 *,.ui-txt-48 *::before,.ui-txt-48 *::after{box-sizing:border-box}
.ui-txt-48 h2,.ui-txt-48 p{margin:0}
.ui-txt-48 h2{font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5;overflow-wrap:anywhere;text-wrap:balance}
.ui-txt-48 .sl-composition{width:100%;max-width:360px;text-align:center;min-width:0}
.ui-txt-48 .sl-note{margin-top:16px;font-size:10px;letter-spacing:.15em;color:var(--sl-muted);line-height:1.7}
.ui-txt-48 :focus-visible{outline:2px solid var(--sl-accent);outline-offset:7px}
.ui-txt-48 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-txt-48 h2 span{display:inline-block;animation:sl-txt-48-gather 1s cubic-bezier(.16,1,.3,1) both}
.ui-txt-48 .sl-asterism{display:flex;align-items:center;justify-content:center;width:100px;margin:20px auto 0}
.ui-txt-48 .sl-asterism i{width:4px;height:4px;border-radius:50%;background:var(--sl-accent)}
.ui-txt-48 .sl-asterism>span{width:35px;height:1px;background:var(--sl-accent);opacity:.4}
@keyframes sl-txt-48-gather{from{opacity:0;transform:translate(var(--sl-x),var(--sl-y)) rotate(var(--sl-r)) scale(.7)}to{opacity:1;transform:translate(0,0) rotate(0) scale(1)}}
.ui-txt-48 h2{line-height:1.75} .ui-txt-48 .sl-asterism{margin-top:16px;width:112px} .ui-txt-48 .sl-asterism>span{width:40px;opacity:.55} .ui-txt-48 h2 span{animation-duration:.8s}
@media(prefers-reduced-motion:reduce){
.ui-txt-48,.ui-txt-48 *,.ui-txt-48 *::before,.ui-txt-48 *::after{animation:none!important;transition:none!important}
.ui-txt-48 [data-sl-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}

}
@media(prefers-reduced-motion:reduce){.ui-txt-48,.ui-txt-48::before,.ui-txt-48::after,.ui-txt-48 *,.ui-txt-48 *::before,.ui-txt-48 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
