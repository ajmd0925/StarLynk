// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useId } from 'react';
export default function TidalVerse({ title = '愿灵感随潮而来', dark = true } = {}) {
  const pathId = `sl-tidal-${useId().replace(/:/g, '')}`;
  return <div className="ui-txt-40 grid place-items-center w-full h-full" style={{ '--sl-ink': dark ? 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,#fff5ff)' : 'color-mix(in srgb,var(--color-6,#430FC9) 18%,#30203f)', '--sl-light': dark ? 'var(--color-1,#FCAEFB)' : 'color-mix(in srgb,var(--color-6,#430FC9) 60%,#30203f)', '--sl-accent': dark ? 'color-mix(in srgb,var(--color-3,#C481FB) 70%,#fff5ff)' : 'color-mix(in srgb,var(--color-4,#A54BF8) 65%,#30203f)', '--sl-muted': dark ? '#d1bddb' : '#6d577a', '--sl-paper': dark ? '#30203f' : '#fff8ff' }}>
    <div className="sl-composition"><span className="sl-caption">灵感潮汐</span><svg viewBox="0 0 360 130" role="img" aria-label={title}><defs><path id={pathId} d="M15 64C75 20 110 108 180 64S285 20 345 64"/></defs><path className="sl-tide" d="M15 88C75 44 110 132 180 88S285 44 345 88" aria-hidden="true"/><text aria-hidden="true"><textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle" textLength={Math.min(285, Math.max(1, Array.from(title).length) * 23)} lengthAdjust="spacingAndGlyphs">{title}</textPath></text></svg><p className="sl-note">一行起伏，两岸相连。</p></div>
    <style>{`
.ui-txt-40{--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-3,#C481FB);--sl-deep:var(--color-6,#430FC9);position:relative;min-width:0;padding:18px;box-sizing:border-box;color:var(--sl-ink);font-family:ui-sans-serif,system-ui,sans-serif}
.ui-txt-40 *,.ui-txt-40 *::before,.ui-txt-40 *::after{box-sizing:border-box}
.ui-txt-40 h2,.ui-txt-40 p{margin:0}
.ui-txt-40 h2{font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5;overflow-wrap:anywhere;text-wrap:balance}
.ui-txt-40 .sl-composition{width:100%;max-width:360px;text-align:center;min-width:0}
.ui-txt-40 .sl-note{margin-top:16px;font-size:10px;letter-spacing:.15em;color:var(--sl-muted);line-height:1.7}
.ui-txt-40 :focus-visible{outline:2px solid var(--sl-accent);outline-offset:7px}
.ui-txt-40 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-txt-40 .sl-caption{font-size:9px;color:var(--sl-accent);letter-spacing:.3em}
.ui-txt-40 svg{display:block;width:100%;height:auto;overflow:visible}
.ui-txt-40 text{fill:var(--sl-ink);font-size:23px;font-family:ui-serif,'Songti SC',serif}
.ui-txt-40 .sl-tide{fill:none;stroke:var(--sl-accent);opacity:.5;stroke-width:.8}
.ui-txt-40 text{font-size:22px} .ui-txt-40 .sl-caption{font-size:11px;letter-spacing:.18em} .ui-txt-40 .sl-tide{opacity:.65}
@media(prefers-reduced-motion:reduce){
.ui-txt-40,.ui-txt-40 *,.ui-txt-40 *::before,.ui-txt-40 *::after{animation:none!important;transition:none!important}
.ui-txt-40 [data-sl-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}

}
@media(prefers-reduced-motion:reduce){.ui-txt-40,.ui-txt-40::before,.ui-txt-40::after,.ui-txt-40 *,.ui-txt-40 *::before,.ui-txt-40 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
