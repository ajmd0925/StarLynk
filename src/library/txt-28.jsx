// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function EchoUnison({ title = '听见灵感的回声', dark = true, replay = 0 } = {}) {

  return <div key={replay} className="ui-txt-28 grid place-items-center w-full h-full" style={{ '--sl-ink': dark ? 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,#fff5ff)' : 'color-mix(in srgb,var(--color-6,#430FC9) 18%,#30203f)', '--sl-light': dark ? 'var(--color-1,#FCAEFB)' : 'color-mix(in srgb,var(--color-6,#430FC9) 60%,#30203f)', '--sl-accent': dark ? 'color-mix(in srgb,var(--color-3,#C481FB) 70%,#fff5ff)' : 'color-mix(in srgb,var(--color-4,#A54BF8) 65%,#30203f)', '--sl-muted': dark ? '#d1bddb' : '#6d577a', '--sl-paper': dark ? '#30203f' : '#fff8ff' }}>
    <div className="sl-composition"><div className="sl-echoes"><span data-sl-motion className="sl-echo sl-left" aria-hidden="true">{title}</span><span data-sl-motion className="sl-echo sl-right" aria-hidden="true">{title}</span><h2 data-sl-motion>{title}</h2></div><p className="sl-note">散落的声音，汇成一句。</p></div>
    <style>{`
.ui-txt-28{--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-3,#C481FB);--sl-deep:var(--color-6,#430FC9);position:relative;min-width:0;padding:18px;box-sizing:border-box;color:var(--sl-ink);font-family:ui-sans-serif,system-ui,sans-serif}
.ui-txt-28 *,.ui-txt-28 *::before,.ui-txt-28 *::after{box-sizing:border-box}
.ui-txt-28 h2,.ui-txt-28 p{margin:0}
.ui-txt-28 h2{font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5;overflow-wrap:anywhere;text-wrap:balance}
.ui-txt-28 .sl-composition{width:100%;max-width:360px;text-align:center;min-width:0}
.ui-txt-28 .sl-note{margin-top:16px;font-size:10px;letter-spacing:.15em;color:var(--sl-muted);line-height:1.7}
.ui-txt-28 :focus-visible{outline:2px solid var(--sl-accent);outline-offset:7px}
.ui-txt-28 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-txt-28 .sl-echoes{position:relative;font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5}
.ui-txt-28 .sl-echo{position:absolute;inset:0;color:var(--sl-accent);animation:sl-txt-28-unison 1.1s ease-out both}
.ui-txt-28 .sl-left{--sl-x:-19px;--sl-y:-14px}
.ui-txt-28 .sl-right{--sl-x:19px;--sl-y:14px}
.ui-txt-28 h2{position:relative;animation:sl-txt-28-clear 1.1s ease-out both}
@keyframes sl-txt-28-unison{0%{opacity:.32;transform:translate(var(--sl-x),var(--sl-y))}90%,100%{opacity:0;transform:translate(0,0)}}
@keyframes sl-txt-28-clear{from{opacity:.25}to{opacity:1}}
.ui-txt-28 .sl-echoes{overflow-wrap:anywhere} .ui-txt-28 .sl-echo{font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5} .ui-txt-28 .sl-left{--sl-x:-12px;--sl-y:-8px} .ui-txt-28 .sl-right{--sl-x:12px;--sl-y:8px}
@media(prefers-reduced-motion:reduce){
.ui-txt-28,.ui-txt-28 *,.ui-txt-28 *::before,.ui-txt-28 *::after{animation:none!important;transition:none!important}
.ui-txt-28 [data-sl-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}
.ui-txt-28 .sl-echo{display:none}
}
@media(prefers-reduced-motion:reduce){.ui-txt-28,.ui-txt-28::before,.ui-txt-28::after,.ui-txt-28 *,.ui-txt-28 *::before,.ui-txt-28 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
