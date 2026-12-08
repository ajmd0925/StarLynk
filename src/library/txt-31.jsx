// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function TicketDigits({ title = '下一站，星光', value = '0428', dark = true, replay = 0 } = {}) {
  const digits = String(value).replace(/\D/g, '').slice(0, 6) || '0428';
  return <div key={replay} className="ui-txt-31 grid place-items-center w-full h-full" style={{ '--sl-ink': dark ? 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,#fff5ff)' : 'color-mix(in srgb,var(--color-6,#430FC9) 18%,#30203f)', '--sl-light': dark ? 'var(--color-1,#FCAEFB)' : 'color-mix(in srgb,var(--color-6,#430FC9) 60%,#30203f)', '--sl-accent': dark ? 'color-mix(in srgb,var(--color-3,#C481FB) 70%,#fff5ff)' : 'color-mix(in srgb,var(--color-4,#A54BF8) 65%,#30203f)', '--sl-muted': dark ? '#d1bddb' : '#6d577a', '--sl-paper': dark ? '#30203f' : '#fff8ff' }}>
    <div className="sl-composition"><p className="sl-label">{title}</p><h2 className="sl-ticket" aria-label={`星光票号 ${digits}`}>{Array.from(digits).map((digit, i) => <span className="sl-window" aria-hidden="true" key={i}><span data-sl-motion className="sl-strip" style={{ '--sl-stop': '-75%', animationDelay: `${i * 100}ms` }}>{[(Number(digit) + 7) % 10, (Number(digit) + 3) % 10, (Number(digit) + 1) % 10, digit].map((d, j) => <b key={j}>{d}</b>)}</span></span>)}</h2><p className="sl-note">单程票 · 有效期为每一个现在</p></div>
    <style>{`
.ui-txt-31{--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-3,#C481FB);--sl-deep:var(--color-6,#430FC9);position:relative;min-width:0;padding:18px;box-sizing:border-box;color:var(--sl-ink);font-family:ui-sans-serif,system-ui,sans-serif}
.ui-txt-31 *,.ui-txt-31 *::before,.ui-txt-31 *::after{box-sizing:border-box}
.ui-txt-31 h2,.ui-txt-31 p{margin:0}
.ui-txt-31 h2{font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5;overflow-wrap:anywhere;text-wrap:balance}
.ui-txt-31 .sl-composition{width:100%;max-width:360px;text-align:center;min-width:0}
.ui-txt-31 .sl-note{margin-top:16px;font-size:10px;letter-spacing:.15em;color:var(--sl-muted);line-height:1.7}
.ui-txt-31 :focus-visible{outline:2px solid var(--sl-accent);outline-offset:7px}
.ui-txt-31 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-txt-31 .sl-label{font-size:11px;color:var(--sl-muted);margin-bottom:17px}
.ui-txt-31 .sl-ticket{display:flex;justify-content:center;gap:7px}
.ui-txt-31 .sl-window{display:block;width:1em;height:1.25em;font-size:clamp(32px,5.8vw,54px);line-height:1.25;overflow:hidden;background:color-mix(in srgb,var(--sl-accent) 13%,var(--sl-paper));border:1px solid color-mix(in srgb,var(--sl-accent) 45%,transparent);border-radius:5px}
.ui-txt-31 .sl-strip{display:block;animation:sl-txt-31-roll 1.3s cubic-bezier(.2,.8,.1,1) both;transform:translateY(-75%)}
.ui-txt-31 b{display:block;height:1.25em;font-weight:500;font-variant-numeric:tabular-nums}
@keyframes sl-txt-31-roll{from{transform:translateY(0)}to{transform:translateY(var(--sl-stop))}}
.ui-txt-31 .sl-ticket{gap:clamp(3px,1.2vw,7px)} .ui-txt-31 .sl-window{flex:0 1 1em;min-width:0;font-size:clamp(26px,5.8vw,48px)}
@media(prefers-reduced-motion:reduce){
.ui-txt-31,.ui-txt-31 *,.ui-txt-31 *::before,.ui-txt-31 *::after{animation:none!important;transition:none!important}
.ui-txt-31 [data-sl-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}
.ui-txt-31 .sl-strip[data-sl-motion]{transform:translateY(-75%)!important}
}
@media(prefers-reduced-motion:reduce){.ui-txt-31,.ui-txt-31::before,.ui-txt-31::after,.ui-txt-31 *,.ui-txt-31 *::before,.ui-txt-31 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
