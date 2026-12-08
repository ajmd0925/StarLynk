// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useId } from 'react';
export default function ValleyInscription({ title = '低谷也藏着星光', dark = true } = {}) {
  const pathId = `sl-valley-${useId().replace(/:/g, '')}`;
  return <div className="ui-txt-38 grid place-items-center w-full h-full" style={{ '--sl-ink': dark ? 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,#fff5ff)' : 'color-mix(in srgb,var(--color-6,#430FC9) 18%,#30203f)', '--sl-light': dark ? 'var(--color-1,#FCAEFB)' : 'color-mix(in srgb,var(--color-6,#430FC9) 60%,#30203f)', '--sl-accent': dark ? 'color-mix(in srgb,var(--color-3,#C481FB) 70%,#fff5ff)' : 'color-mix(in srgb,var(--color-4,#A54BF8) 65%,#30203f)', '--sl-muted': dark ? '#d1bddb' : '#6d577a', '--sl-paper': dark ? '#30203f' : '#fff8ff' }}>
    <div className="sl-composition"><svg viewBox="0 0 360 150" role="img" aria-label={title}><defs><path id={pathId} d="M20 39 Q180 184 340 39"/></defs><path className="sl-guide" d="M20 63 Q180 208 340 63" aria-hidden="true"/><text aria-hidden="true"><textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle" textLength={Math.min(280, Math.max(1, Array.from(title).length) * 23)} lengthAdjust="spacingAndGlyphs">{title}</textPath></text><circle cx="180" cy="33" r="3" aria-hidden="true"/></svg><p className="sl-note">向下生根，也向上看。</p></div>
    <style>{`
.ui-txt-38{--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-3,#C481FB);--sl-deep:var(--color-6,#430FC9);position:relative;min-width:0;padding:18px;box-sizing:border-box;color:var(--sl-ink);font-family:ui-sans-serif,system-ui,sans-serif}
.ui-txt-38 *,.ui-txt-38 *::before,.ui-txt-38 *::after{box-sizing:border-box}
.ui-txt-38 h2,.ui-txt-38 p{margin:0}
.ui-txt-38 h2{font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5;overflow-wrap:anywhere;text-wrap:balance}
.ui-txt-38 .sl-composition{width:100%;max-width:360px;text-align:center;min-width:0}
.ui-txt-38 .sl-note{margin-top:16px;font-size:10px;letter-spacing:.15em;color:var(--sl-muted);line-height:1.7}
.ui-txt-38 :focus-visible{outline:2px solid var(--sl-accent);outline-offset:7px}
.ui-txt-38 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-txt-38 svg{display:block;width:100%;height:auto;overflow:visible}
.ui-txt-38 text{fill:var(--sl-ink);font-size:26px;letter-spacing:3px;font-weight:650}
.ui-txt-38 .sl-guide{fill:none;stroke:var(--sl-accent);stroke-width:.8;opacity:.5}
.ui-txt-38 circle{fill:var(--sl-accent)}
.ui-txt-38 text{font-size:24px;letter-spacing:1px;font-weight:600} .ui-txt-38 .sl-guide{opacity:.7} .ui-txt-38 circle{r:2.5}
@media(prefers-reduced-motion:reduce){
.ui-txt-38,.ui-txt-38 *,.ui-txt-38 *::before,.ui-txt-38 *::after{animation:none!important;transition:none!important}
.ui-txt-38 [data-sl-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}

}
@media(prefers-reduced-motion:reduce){.ui-txt-38,.ui-txt-38::before,.ui-txt-38::after,.ui-txt-38 *,.ui-txt-38 *::before,.ui-txt-38 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
