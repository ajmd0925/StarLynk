// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useEffect, useState } from 'react';
export default function SignalDecoding({ duration = 1350, title = '灵感已经接通', dark = true, replay = 0 } = {}) {
  const milliseconds = Number.isFinite(duration) ? Math.max(1, duration) : 1350;
  const [display, setDisplay] = useState(title);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const chars = Array.from(title);
    const alphabet = ['◇', '＋', '∶', '×', '○', '∴'];
    let frame;
    function play() {
      cancelAnimationFrame(frame);
      if (media.matches) { setDisplay(title); return; }
      const start = performance.now();
      let previous = -1;
      function tick(now) {
        const elapsed = now - start;
        const phase = Math.floor(elapsed / 65);
        if (phase !== previous) {
          const resolved = Math.floor(Math.min(1, elapsed / milliseconds) * chars.length);
          setDisplay(chars.map((char, i) => i < resolved || /\s/.test(char) ? char : alphabet[(phase + i * 3) % alphabet.length]).join(''));
          previous = phase;
        }
        if (elapsed < milliseconds) frame = requestAnimationFrame(tick);
        else setDisplay(title);
      }
      frame = requestAnimationFrame(tick);
    }
    play();
    media.addEventListener('change', play);
    return () => { cancelAnimationFrame(frame); media.removeEventListener('change', play); };
  }, [title, replay, milliseconds]);
  return <div key={replay} className="ui-txt-33 grid place-items-center w-full h-full" style={{ '--sl-ink': dark ? 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,#fff5ff)' : 'color-mix(in srgb,var(--color-6,#430FC9) 18%,#30203f)', '--sl-light': dark ? 'var(--color-1,#FCAEFB)' : 'color-mix(in srgb,var(--color-6,#430FC9) 60%,#30203f)', '--sl-accent': dark ? 'color-mix(in srgb,var(--color-3,#C481FB) 70%,#fff5ff)' : 'color-mix(in srgb,var(--color-4,#A54BF8) 65%,#30203f)', '--sl-muted': dark ? '#d1bddb' : '#6d577a', '--sl-paper': dark ? '#30203f' : '#fff8ff' }}>
    <div className="sl-composition"><span className="sl-signal" aria-hidden="true">讯号 / 已连结</span><h2 aria-label={title}><span aria-hidden="true">{display}</span></h2><p className="sl-note">将散落的符号，译成心意。</p></div>
    <style>{`
.ui-txt-33{--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-3,#C481FB);--sl-deep:var(--color-6,#430FC9);position:relative;min-width:0;padding:18px;box-sizing:border-box;color:var(--sl-ink);font-family:ui-sans-serif,system-ui,sans-serif}
.ui-txt-33 *,.ui-txt-33 *::before,.ui-txt-33 *::after{box-sizing:border-box}
.ui-txt-33 h2,.ui-txt-33 p{margin:0}
.ui-txt-33 h2{font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5;overflow-wrap:anywhere;text-wrap:balance}
.ui-txt-33 .sl-composition{width:100%;max-width:360px;text-align:center;min-width:0}
.ui-txt-33 .sl-note{margin-top:16px;font-size:10px;letter-spacing:.15em;color:var(--sl-muted);line-height:1.7}
.ui-txt-33 :focus-visible{outline:2px solid var(--sl-accent);outline-offset:7px}
.ui-txt-33 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-txt-33 .sl-signal{display:block;font-size:9px;color:var(--sl-accent);letter-spacing:.22em;margin-bottom:18px}
.ui-txt-33 h2{font-family:ui-monospace,monospace;letter-spacing:.06em;min-height:1.5em}
.ui-txt-33 h2::after{content:'·';color:var(--sl-accent);margin-left:5px}
.ui-txt-33 h2{line-height:1.75;letter-spacing:.025em;min-height:1.75em} .ui-txt-33 .sl-signal{font-size:11px;letter-spacing:.16em}
@media(prefers-reduced-motion:reduce){
.ui-txt-33,.ui-txt-33 *,.ui-txt-33 *::before,.ui-txt-33 *::after{animation:none!important;transition:none!important}
.ui-txt-33 [data-sl-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}

}
@media(prefers-reduced-motion:reduce){.ui-txt-33,.ui-txt-33::before,.ui-txt-33::after,.ui-txt-33 *,.ui-txt-33 *::before,.ui-txt-33 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
