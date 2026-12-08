// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function VerticalLetter({ title = '把星光写进日常', dark = true } = {}) {

  return <div className="ui-txt-37 grid place-items-center w-full h-full" style={{ '--sl-ink': dark ? 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,#fff5ff)' : 'color-mix(in srgb,var(--color-6,#430FC9) 18%,#30203f)', '--sl-light': dark ? 'var(--color-1,#FCAEFB)' : 'color-mix(in srgb,var(--color-6,#430FC9) 60%,#30203f)', '--sl-accent': dark ? 'color-mix(in srgb,var(--color-3,#C481FB) 70%,#fff5ff)' : 'color-mix(in srgb,var(--color-4,#A54BF8) 65%,#30203f)', '--sl-muted': dark ? '#d1bddb' : '#6d577a', '--sl-paper': dark ? '#30203f' : '#fff8ff' }}>
    <div className="sl-vertical"><span className="sl-seal" aria-hidden="true">星<br/>笺</span><h2>{title}</h2><p>写给每一个<br/>认真生活的你</p><span className="sl-date">星联 · 此刻</span></div>
    <style>{`
.ui-txt-37{--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-3,#C481FB);--sl-deep:var(--color-6,#430FC9);position:relative;min-width:0;padding:18px;box-sizing:border-box;color:var(--sl-ink);font-family:ui-sans-serif,system-ui,sans-serif}
.ui-txt-37 *,.ui-txt-37 *::before,.ui-txt-37 *::after{box-sizing:border-box}
.ui-txt-37 h2,.ui-txt-37 p{margin:0}
.ui-txt-37 h2{font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5;overflow-wrap:anywhere;text-wrap:balance}
.ui-txt-37 .sl-composition{width:100%;max-width:360px;text-align:center;min-width:0}
.ui-txt-37 .sl-note{margin-top:16px;font-size:10px;letter-spacing:.15em;color:var(--sl-muted);line-height:1.7}
.ui-txt-37 :focus-visible{outline:2px solid var(--sl-accent);outline-offset:7px}
.ui-txt-37 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-txt-37 .sl-vertical{display:flex;justify-content:center;gap:22px;max-width:100%;height:182px;align-items:flex-start}
.ui-txt-37 h2{writing-mode:vertical-rl;font-family:ui-serif,'Songti SC',serif;font-size:25px;line-height:1.45;max-height:182px;max-width:100px;letter-spacing:.13em}
.ui-txt-37 .sl-vertical>p{writing-mode:vertical-rl;font-size:10px;line-height:2;color:var(--sl-muted);letter-spacing:.2em;margin-top:22px}
.ui-txt-37 .sl-seal{border:1px solid var(--sl-accent);font-size:10px;padding:5px;line-height:1.35;color:var(--sl-accent);margin-top:9px}
.ui-txt-37 .sl-date{writing-mode:vertical-rl;font-size:9px;letter-spacing:.18em;color:var(--sl-muted);align-self:flex-end}
.ui-txt-37 .sl-vertical{gap:16px;height:auto;min-height:182px;overflow:auto} .ui-txt-37 h2{max-width:140px;font-size:24px;overflow-wrap:anywhere} .ui-txt-37 .sl-date{flex:none;font-size:10px} .ui-txt-37 .sl-seal{flex:none}
@media(prefers-reduced-motion:reduce){
.ui-txt-37,.ui-txt-37 *,.ui-txt-37 *::before,.ui-txt-37 *::after{animation:none!important;transition:none!important}
.ui-txt-37 [data-sl-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}

}
@media(prefers-reduced-motion:reduce){.ui-txt-37,.ui-txt-37::before,.ui-txt-37::after,.ui-txt-37 *,.ui-txt-37 *::before,.ui-txt-37 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
