// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useEffect, useState } from 'react';
export default function MilestoneFigure({ duration = 1350, title = '灵感里程', value = 1280, dark = true, replay = 0 } = {}) {
  const milliseconds = Number.isFinite(duration) ? Math.max(1, duration) : 1350;
  const target = Number.isFinite(value) ? Math.max(0, Math.round(value)) : 1280;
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
        setAmount(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    }
    play();
    media.addEventListener('change', play);
    return () => { cancelAnimationFrame(frame); media.removeEventListener('change', play); };
  }, [target, replay, milliseconds]);
  return <div key={replay} className="ui-txt-29 grid place-items-center w-full h-full" style={{ '--sl-ink': dark ? 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,#fff5ff)' : 'color-mix(in srgb,var(--color-6,#430FC9) 18%,#30203f)', '--sl-light': dark ? 'var(--color-1,#FCAEFB)' : 'color-mix(in srgb,var(--color-6,#430FC9) 60%,#30203f)', '--sl-accent': dark ? 'color-mix(in srgb,var(--color-3,#C481FB) 70%,#fff5ff)' : 'color-mix(in srgb,var(--color-4,#A54BF8) 65%,#30203f)', '--sl-muted': dark ? '#d1bddb' : '#6d577a', '--sl-paper': dark ? '#30203f' : '#fff8ff' }}>
    <div className="sl-composition"><p className="sl-label">{title}</p><h2 aria-label={`${target.toLocaleString('zh-CN')} 次相遇`}><strong aria-hidden="true">{amount.toLocaleString('zh-CN')}</strong><span aria-hidden="true">次</span></h2><div className="sl-ruler" aria-hidden="true"/><p className="sl-note">每一次连结，都值得记录。</p></div>
    <style>{`
.ui-txt-29{--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-3,#C481FB);--sl-deep:var(--color-6,#430FC9);position:relative;min-width:0;padding:18px;box-sizing:border-box;color:var(--sl-ink);font-family:ui-sans-serif,system-ui,sans-serif}
.ui-txt-29 *,.ui-txt-29 *::before,.ui-txt-29 *::after{box-sizing:border-box}
.ui-txt-29 h2,.ui-txt-29 p{margin:0}
.ui-txt-29 h2{font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5;overflow-wrap:anywhere;text-wrap:balance}
.ui-txt-29 .sl-composition{width:100%;max-width:360px;text-align:center;min-width:0}
.ui-txt-29 .sl-note{margin-top:16px;font-size:10px;letter-spacing:.15em;color:var(--sl-muted);line-height:1.7}
.ui-txt-29 :focus-visible{outline:2px solid var(--sl-accent);outline-offset:7px}
.ui-txt-29 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-txt-29 .sl-label{font-size:10px;letter-spacing:.25em;color:var(--sl-accent);margin-bottom:9px}
.ui-txt-29 h2{display:flex;justify-content:center;align-items:baseline;gap:10px}
.ui-txt-29 strong{font-size:clamp(42px,7vw,72px);font-weight:500;line-height:1.1;letter-spacing:-.06em;font-variant-numeric:tabular-nums}
.ui-txt-29 h2>span{font-size:12px;font-weight:400;color:var(--sl-muted)}
.ui-txt-29 .sl-ruler{height:10px;margin:17px auto 0;width:85%;background:repeating-linear-gradient(90deg,var(--sl-accent) 0 1px,transparent 1px 12px);opacity:.5;border-bottom:1px solid var(--sl-accent)}
.ui-txt-29 h2{flex-wrap:wrap;min-width:0} .ui-txt-29 strong{max-width:100%;overflow-wrap:anywhere;font-size:clamp(36px,7vw,68px);letter-spacing:-.035em} .ui-txt-29 .sl-label{font-size:11px}
@media(prefers-reduced-motion:reduce){
.ui-txt-29,.ui-txt-29 *,.ui-txt-29 *::before,.ui-txt-29 *::after{animation:none!important;transition:none!important}
.ui-txt-29 [data-sl-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}

}
@media(prefers-reduced-motion:reduce){.ui-txt-29,.ui-txt-29::before,.ui-txt-29::after,.ui-txt-29 *,.ui-txt-29 *::before,.ui-txt-29 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
