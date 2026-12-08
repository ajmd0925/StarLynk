// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useEffect, useState } from 'react';
export default function MarginDelta({ duration = 1350, title = '今日新增灵感', value = 24, dark = true, replay = 0 } = {}) {
  const milliseconds = Number.isFinite(duration) ? Math.max(1, duration) : 1350;
  const target = Number.isFinite(value) ? Math.round(value) : 24;
  const [amount, setAmount] = useState(0);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame;
    function play() {
      cancelAnimationFrame(frame);
      if (media.matches) { setAmount(target); return; }
      setAmount(0);
      const start = performance.now();
      function tick(now) {
        const p = Math.min(1, (now - start) / milliseconds);
        setAmount(Math.round(target * (1 - Math.pow(1 - p, 4))));
        if (p < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    }
    play();
    media.addEventListener('change', play);
    return () => { cancelAnimationFrame(frame); media.removeEventListener('change', play); };
  }, [target, replay, milliseconds]);
  return <div key={replay} className="ui-txt-32 grid place-items-center w-full h-full" style={{ '--sl-ink': dark ? 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,#fff5ff)' : 'color-mix(in srgb,var(--color-6,#430FC9) 18%,#30203f)', '--sl-light': dark ? 'var(--color-1,#FCAEFB)' : 'color-mix(in srgb,var(--color-6,#430FC9) 60%,#30203f)', '--sl-accent': dark ? 'color-mix(in srgb,var(--color-3,#C481FB) 70%,#fff5ff)' : 'color-mix(in srgb,var(--color-4,#A54BF8) 65%,#30203f)', '--sl-muted': dark ? '#d1bddb' : '#6d577a', '--sl-paper': dark ? '#30203f' : '#fff8ff' }}>
    <div className="sl-composition"><div className="sl-delta"><span className="sl-plus" aria-hidden="true">{target < 0 ? '↘' : target > 0 ? '↗' : '→'}</span><h2 aria-label={`${title}，${target > 0 ? '增加' : target < 0 ? '减少' : '变化'} ${Math.abs(target)}`}><strong aria-hidden="true">{amount > 0 ? '+' : ''}{amount}</strong></h2><span className="sl-side" aria-hidden="true">日<br/>增<br/>量</span></div><p className="sl-note">{title} · 比昨天更靠近一步</p></div>
    <style>{`
.ui-txt-32{--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-3,#C481FB);--sl-deep:var(--color-6,#430FC9);position:relative;min-width:0;padding:18px;box-sizing:border-box;color:var(--sl-ink);font-family:ui-sans-serif,system-ui,sans-serif}
.ui-txt-32 *,.ui-txt-32 *::before,.ui-txt-32 *::after{box-sizing:border-box}
.ui-txt-32 h2,.ui-txt-32 p{margin:0}
.ui-txt-32 h2{font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5;overflow-wrap:anywhere;text-wrap:balance}
.ui-txt-32 .sl-composition{width:100%;max-width:360px;text-align:center;min-width:0}
.ui-txt-32 .sl-note{margin-top:16px;font-size:10px;letter-spacing:.15em;color:var(--sl-muted);line-height:1.7}
.ui-txt-32 :focus-visible{outline:2px solid var(--sl-accent);outline-offset:7px}
.ui-txt-32 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-txt-32 .sl-delta{display:flex;align-items:center;justify-content:center;gap:14px}
.ui-txt-32 strong{font-size:clamp(52px,8vw,82px);line-height:1.1;letter-spacing:-.06em;font-weight:650;font-variant-numeric:tabular-nums}
.ui-txt-32 .sl-plus{align-self:flex-start;color:var(--sl-accent);font-size:27px}
.ui-txt-32 .sl-side{border-left:1px solid var(--sl-accent);padding-left:10px;font-size:9px;line-height:1.8;color:var(--sl-muted)}
.ui-txt-32 .sl-delta{flex-wrap:wrap;gap:10px} .ui-txt-32 strong{font-size:clamp(40px,8vw,76px);overflow-wrap:anywhere} .ui-txt-32 .sl-side{font-size:11px;flex:none}
@media(prefers-reduced-motion:reduce){
.ui-txt-32,.ui-txt-32 *,.ui-txt-32 *::before,.ui-txt-32 *::after{animation:none!important;transition:none!important}
.ui-txt-32 [data-sl-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}

}
@media(prefers-reduced-motion:reduce){.ui-txt-32,.ui-txt-32::before,.ui-txt-32::after,.ui-txt-32 *,.ui-txt-32 *::before,.ui-txt-32 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
