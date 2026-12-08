// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useEffect, useState } from 'react';
export default function DecimalReading({ duration = 1350, title = '今日灵感温度', value = 98.6, dark = true, replay = 0 } = {}) {
  const milliseconds = Number.isFinite(duration) ? Math.max(1, duration) : 1350;
  const target = Number.isFinite(value) ? Math.round(value * 10) / 10 : 98.6;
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
        setAmount(p === 1 ? target : Math.round(target * (1 - Math.pow(1 - p, 2)) * 10) / 10);
        if (p < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    }
    play();
    media.addEventListener('change', play);
    return () => { cancelAnimationFrame(frame); media.removeEventListener('change', play); };
  }, [target, replay, milliseconds]);
  return <div key={replay} className="ui-txt-30 grid place-items-center w-full h-full" style={{ '--sl-ink': dark ? 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,#fff5ff)' : 'color-mix(in srgb,var(--color-6,#430FC9) 18%,#30203f)', '--sl-light': dark ? 'var(--color-1,#FCAEFB)' : 'color-mix(in srgb,var(--color-6,#430FC9) 60%,#30203f)', '--sl-accent': dark ? 'color-mix(in srgb,var(--color-3,#C481FB) 70%,#fff5ff)' : 'color-mix(in srgb,var(--color-4,#A54BF8) 65%,#30203f)', '--sl-muted': dark ? '#d1bddb' : '#6d577a', '--sl-paper': dark ? '#30203f' : '#fff8ff' }}>
    <div className="sl-composition"><p className="sl-label">{title}</p><h2 aria-label={`${target.toFixed(1)} 摄氏度`}><span aria-hidden="true">{amount.toFixed(1)}<sup>°</sup></span></h2><div className="sl-thermo" aria-hidden="true"><i style={{ transform: `scaleX(${Math.min(100, Math.max(0, amount)) / 100})` }}/></div><p className="sl-note">保持一点点，刚好的热爱。</p></div>
    <style>{`
.ui-txt-30{--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-3,#C481FB);--sl-deep:var(--color-6,#430FC9);position:relative;min-width:0;padding:18px;box-sizing:border-box;color:var(--sl-ink);font-family:ui-sans-serif,system-ui,sans-serif}
.ui-txt-30 *,.ui-txt-30 *::before,.ui-txt-30 *::after{box-sizing:border-box}
.ui-txt-30 h2,.ui-txt-30 p{margin:0}
.ui-txt-30 h2{font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5;overflow-wrap:anywhere;text-wrap:balance}
.ui-txt-30 .sl-composition{width:100%;max-width:360px;text-align:center;min-width:0}
.ui-txt-30 .sl-note{margin-top:16px;font-size:10px;letter-spacing:.15em;color:var(--sl-muted);line-height:1.7}
.ui-txt-30 :focus-visible{outline:2px solid var(--sl-accent);outline-offset:7px}
.ui-txt-30 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-txt-30 .sl-label{font-size:11px;letter-spacing:.15em;color:var(--sl-muted)}
.ui-txt-30 h2{font-size:clamp(56px,8vw,82px);font-weight:350;font-variant-numeric:tabular-nums;letter-spacing:-.07em;color:var(--sl-light)}
.ui-txt-30 sup{font-size:.42em;vertical-align:super;margin-left:6px}
.ui-txt-30 .sl-thermo{width:65%;height:4px;border-radius:4px;overflow:hidden;background:color-mix(in srgb,var(--sl-accent) 20%,transparent);margin:0 auto}
.ui-txt-30 .sl-thermo i{display:block;height:100%;background:linear-gradient(90deg,var(--sl-accent),var(--sl-light))}
.ui-txt-30 h2{overflow-wrap:anywhere;font-size:clamp(44px,8vw,76px);letter-spacing:-.04em} .ui-txt-30 .sl-thermo i{width:100%;transform-origin:left}
@media(prefers-reduced-motion:reduce){
.ui-txt-30,.ui-txt-30 *,.ui-txt-30 *::before,.ui-txt-30 *::after{animation:none!important;transition:none!important}
.ui-txt-30 [data-sl-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}

}
@media(prefers-reduced-motion:reduce){.ui-txt-30,.ui-txt-30::before,.ui-txt-30::after,.ui-txt-30 *,.ui-txt-30 *::before,.ui-txt-30 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
