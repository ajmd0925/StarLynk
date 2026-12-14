// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useId } from 'react';
export default function CircularPostmark({ title = '星光与你同在 · 灵感由此连结 · ', dark = true } = {}) {
  const pathId = `sl-postmark-${useId().replace(/:/g, '')}`;
  return <div className="ui-txt-39 grid place-items-center w-full h-full" style={{ '--sl-ink': dark ? 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,#fff5ff)' : 'color-mix(in srgb,var(--color-6,#430FC9) 18%,#30203f)', '--sl-light': dark ? 'var(--color-1,#FCAEFB)' : 'color-mix(in srgb,var(--color-6,#430FC9) 60%,#30203f)', '--sl-accent': dark ? 'color-mix(in srgb,var(--color-3,#C481FB) 70%,#fff5ff)' : 'color-mix(in srgb,var(--color-4,#A54BF8) 65%,#30203f)', '--sl-muted': dark ? '#d1bddb' : '#6d577a', '--sl-paper': dark ? '#30203f' : '#fff8ff' }}>
    <div className="sl-postmark"><svg viewBox="0 0 200 200" role="img" aria-label={title}><defs><path id={pathId} d="M100 100m-73 0a73 73 0 1 1 146 0a73 73 0 1 1-146 0"/></defs><circle className="sl-inner" cx="100" cy="100" r="53" aria-hidden="true"/><text aria-hidden="true"><textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle" textLength={Math.min(455, Math.max(1, Array.from(title).length) * 17)} lengthAdjust="spacingAndGlyphs">{title}</textPath></text><path className="sl-star" d="M100 67 108 92 133 100 108 108 100 133 92 108 67 100 92 92Z" aria-hidden="true"/></svg><span aria-hidden="true">星联邮局 / 心意已寄出</span></div>
    <style>{`
.ui-txt-39{--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-3,#C481FB);--sl-deep:var(--color-6,#430FC9);position:relative;min-width:0;padding:18px;box-sizing:border-box;color:var(--sl-ink);font-family:ui-sans-serif,system-ui,sans-serif}
.ui-txt-39 *,.ui-txt-39 *::before,.ui-txt-39 *::after{box-sizing:border-box}
.ui-txt-39 h2,.ui-txt-39 p{margin:0}
.ui-txt-39 h2{font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5;overflow-wrap:anywhere;text-wrap:balance}
.ui-txt-39 .sl-composition{width:100%;max-width:360px;text-align:center;min-width:0}
.ui-txt-39 .sl-note{margin-top:16px;font-size:10px;letter-spacing:.15em;color:var(--sl-muted);line-height:1.7}
.ui-txt-39 :focus-visible{outline:2px solid var(--sl-accent);outline-offset:7px}
.ui-txt-39 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-txt-39 .sl-postmark{width:190px;max-width:100%;text-align:center}
.ui-txt-39 svg{width:100%;height:auto;display:block}
.ui-txt-39 text{fill:var(--sl-ink);font-size:13px;font-weight:550;letter-spacing:3px}
.ui-txt-39 .sl-inner{fill:none;stroke:var(--sl-accent);stroke-width:.7;stroke-dasharray:2 5;opacity:.7}
.ui-txt-39 .sl-star{fill:color-mix(in srgb,var(--sl-accent) 25%,transparent);stroke:var(--sl-accent);stroke-width:1}
.ui-txt-39 .sl-postmark>span{font-size:8px;letter-spacing:.16em;color:var(--sl-muted)}
.ui-txt-39 .sl-postmark{width:210px} .ui-txt-39 text{letter-spacing:1px} .ui-txt-39 .sl-postmark>span{font-size:10px;line-height:1.8} .ui-txt-39 .sl-inner{stroke-width:1;opacity:.6}
@media(prefers-reduced-motion:reduce){
.ui-txt-39,.ui-txt-39 *,.ui-txt-39 *::before,.ui-txt-39 *::after{animation:none!important;transition:none!important}
.ui-txt-39 [data-sl-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}

}
/* Size the postmark from its own preview, including short card stages. */
.ui-txt-39{container:sl-postmark / size}
@container sl-postmark (max-height:250px){.ui-txt-39 .sl-postmark{width:min(210px,100%,max(100px,calc(100cqh - 24px)))}}
@media(prefers-reduced-motion:reduce){.ui-txt-39,.ui-txt-39::before,.ui-txt-39::after,.ui-txt-39 *,.ui-txt-39 *::before,.ui-txt-39 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
