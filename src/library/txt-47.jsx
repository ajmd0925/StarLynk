// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function CollageLabels({ title = '把快乐排成一行', dark = true, replay = 0 } = {}) {

  return <div key={replay} className="ui-txt-47 grid place-items-center w-full h-full" style={{ '--sl-ink': dark ? 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,#fff5ff)' : 'color-mix(in srgb,var(--color-6,#430FC9) 18%,#30203f)', '--sl-light': dark ? 'var(--color-1,#FCAEFB)' : 'color-mix(in srgb,var(--color-6,#430FC9) 60%,#30203f)', '--sl-accent': dark ? 'color-mix(in srgb,var(--color-3,#C481FB) 70%,#fff5ff)' : 'color-mix(in srgb,var(--color-4,#A54BF8) 65%,#30203f)', '--sl-muted': dark ? '#d1bddb' : '#6d577a', '--sl-paper': dark ? '#30203f' : '#fff8ff' }}>
    <div className="sl-composition"><h2 aria-label={title}>{Array.from(title).map((char, i) => <span className="sl-label-wrap" aria-hidden="true" key={i} style={{ '--sl-angle': `${[-4, 2, -1, 4][i % 4]}deg` }}><span data-sl-motion style={{ animationDelay: `${Math.min(600, i * 85)}ms`, background: i % 2 ? 'color-mix(in srgb,var(--color-3,#C481FB) 65%,#fff)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 85%,#fff)' }}>{char}</span></span>)}</h2><p className="sl-note">不必整齐划一，也能刚刚好。</p></div>
    <style>{`
.ui-txt-47{--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-3,#C481FB);--sl-deep:var(--color-6,#430FC9);position:relative;min-width:0;padding:18px;box-sizing:border-box;color:var(--sl-ink);font-family:ui-sans-serif,system-ui,sans-serif}
.ui-txt-47 *,.ui-txt-47 *::before,.ui-txt-47 *::after{box-sizing:border-box}
.ui-txt-47 h2,.ui-txt-47 p{margin:0}
.ui-txt-47 h2{font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5;overflow-wrap:anywhere;text-wrap:balance}
.ui-txt-47 .sl-composition{width:100%;max-width:360px;text-align:center;min-width:0}
.ui-txt-47 .sl-note{margin-top:16px;font-size:10px;letter-spacing:.15em;color:var(--sl-muted);line-height:1.7}
.ui-txt-47 :focus-visible{outline:2px solid var(--sl-accent);outline-offset:7px}
.ui-txt-47 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-txt-47 h2{display:flex;justify-content:center;flex-wrap:wrap;gap:5px;font-size:clamp(22px,2.7vw,30px)}
.ui-txt-47 .sl-label-wrap{display:inline-block;transform:rotate(var(--sl-angle));margin:4px 0}
.ui-txt-47 .sl-label-wrap>span{display:block;padding:2px 5px;color:#241a2d;border-radius:2px;animation:sl-txt-47-stick .6s cubic-bezier(.16,1,.3,1) both;box-shadow:1px 2px 0 #0002}
@keyframes sl-txt-47-stick{from{opacity:0;transform:translateY(-12px) scale(1.08)}to{opacity:1;transform:translateY(0) scale(1)}}
.ui-txt-47 h2{gap:6px;row-gap:10px} .ui-txt-47 .sl-label-wrap>span{padding:3px 6px;animation-duration:.45s;border:1px solid #ffffff60}
@media(prefers-reduced-motion:reduce){
.ui-txt-47,.ui-txt-47 *,.ui-txt-47 *::before,.ui-txt-47 *::after{animation:none!important;transition:none!important}
.ui-txt-47 [data-sl-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}

}
@media(prefers-reduced-motion:reduce){.ui-txt-47,.ui-txt-47::before,.ui-txt-47::after,.ui-txt-47 *,.ui-txt-47 *::before,.ui-txt-47 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
