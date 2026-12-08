// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function SeamLetter({ title = '在此刻相遇', dark = true, replay = 0 } = {}) {

  return <div key={replay} className="ui-txt-23 grid place-items-center w-full h-full" style={{ '--sl-ink': dark ? 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,#fff5ff)' : 'color-mix(in srgb,var(--color-6,#430FC9) 18%,#30203f)', '--sl-light': dark ? 'var(--color-1,#FCAEFB)' : 'color-mix(in srgb,var(--color-6,#430FC9) 60%,#30203f)', '--sl-accent': dark ? 'color-mix(in srgb,var(--color-3,#C481FB) 70%,#fff5ff)' : 'color-mix(in srgb,var(--color-4,#A54BF8) 65%,#30203f)', '--sl-muted': dark ? '#d1bddb' : '#6d577a', '--sl-paper': dark ? '#30203f' : '#fff8ff' }}>
    <div className="sl-composition"><div className="sl-seam"><h2 className="sl-sr">{title}</h2><div className="sl-half sl-upper" aria-hidden="true"><span data-sl-motion>{title}</span></div><div className="sl-half sl-lower" aria-hidden="true"><span data-sl-motion>{title}</span></div></div><p className="sl-note">两半心意 · 合成一句</p></div>
    <style>{`
.ui-txt-23{--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-3,#C481FB);--sl-deep:var(--color-6,#430FC9);position:relative;min-width:0;padding:18px;box-sizing:border-box;color:var(--sl-ink);font-family:ui-sans-serif,system-ui,sans-serif}
.ui-txt-23 *,.ui-txt-23 *::before,.ui-txt-23 *::after{box-sizing:border-box}
.ui-txt-23 h2,.ui-txt-23 p{margin:0}
.ui-txt-23 h2{font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5;overflow-wrap:anywhere;text-wrap:balance}
.ui-txt-23 .sl-composition{width:100%;max-width:360px;text-align:center;min-width:0}
.ui-txt-23 .sl-note{margin-top:16px;font-size:10px;letter-spacing:.15em;color:var(--sl-muted);line-height:1.7}
.ui-txt-23 :focus-visible{outline:2px solid var(--sl-accent);outline-offset:7px}
.ui-txt-23 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-txt-23 .sl-seam{position:relative;min-height:1.6em;font-size:clamp(25px,3.6vw,42px);font-weight:750;line-height:1.6;overflow-wrap:anywhere}
.ui-txt-23 .sl-half{width:100%}
.ui-txt-23 .sl-half span{display:block;animation:sl-txt-23-join .9s cubic-bezier(.2,.8,.2,1) both}
.ui-txt-23 .sl-upper{clip-path:inset(0 0 50% 0)}
.ui-txt-23 .sl-upper span{--sl-from:-20px}
.ui-txt-23 .sl-lower{position:absolute;inset:0;clip-path:inset(50% 0 0 0);color:var(--sl-light)}
.ui-txt-23 .sl-lower span{--sl-from:20px}
@keyframes sl-txt-23-join{from{opacity:0;transform:translateX(var(--sl-from))}to{opacity:1;transform:translateX(0)}}
.ui-txt-23 .sl-seam{line-height:1.7;padding:4px 0} .ui-txt-23 .sl-lower{padding:4px 0} .ui-txt-23 .sl-half span{animation-duration:.75s}
@media(prefers-reduced-motion:reduce){
.ui-txt-23,.ui-txt-23 *,.ui-txt-23 *::before,.ui-txt-23 *::after{animation:none!important;transition:none!important}
.ui-txt-23 [data-sl-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}

}
@media(prefers-reduced-motion:reduce){.ui-txt-23,.ui-txt-23::before,.ui-txt-23::after,.ui-txt-23 *,.ui-txt-23 *::before,.ui-txt-23 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
