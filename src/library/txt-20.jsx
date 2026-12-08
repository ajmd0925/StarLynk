// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useId } from 'react';

export default function ArcMessage({ title = '把每一次相逢连成星光', caption = '灵感，由此连结', dark = true } = {}) {
  const pathId = `arc-${useId().replace(/:/g, "")}`;
  return <div className="ui-txt-20" style={{ '--ink': dark ? '#f6ecff' : '#48256d', '--muted': dark ? '#c5a9d5' : '#846990', '--paper': dark ? '#352147' : '#f4eaf9' }}>
    <div className="arc-message"><svg viewBox="0 0 400 180" role="img" aria-label={title}>
      <defs><path id={pathId} d="M35 144Q200 -18 365 144" /></defs>
      <path className="guide" d="M49 157Q200 5 351 157" aria-hidden="true" /><text aria-hidden="true" style={{fontSize: Math.min(23, 350 / Math.max(1, Array.from(title).length))}}><textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle">{title}</textPath></text>
      <path className="star" d="M200 98l4 13 13 4-13 4-4 13-4-13-13-4 13-4Z" aria-hidden="true" />
    </svg><p>{caption}</p></div>
    <style>{`
.ui-txt-20{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:12px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-txt-20 *,.ui-txt-20 *::before,.ui-txt-20 *::after{box-sizing:border-box}
.ui-txt-20 h2,.ui-txt-20 p{margin:0}
.ui-txt-20 h2{font-size:clamp(24px,3.4vw,42px);font-weight:750;line-height:1.5;text-wrap:balance;text-align:center;overflow-wrap:anywhere}
.ui-txt-20 :focus-visible{outline:2px solid #c481fb;outline-offset:6px;border-radius:3px}

.ui-txt-20 .arc-message{width:100%;max-width:400px;text-align:center}
.ui-txt-20 svg{width:100%;height:auto;overflow:visible;display:block}
.ui-txt-20 text{fill:var(--ink);font-size:23px;font-weight:550;letter-spacing:2px;font-family:inherit}
.ui-txt-20 .guide{fill:none;stroke:#b48ec244;stroke-width:1;stroke-dasharray:2 7}
.ui-txt-20 .star{fill:#bf95dc;stroke:none}
.ui-txt-20 p{font-size:10px;color:var(--muted);letter-spacing:.22em;margin-top:5px}

.ui-txt-20 text{letter-spacing:1px} .ui-txt-20 .guide{stroke:#9e6bb278} .ui-txt-20 p{font-size:11px;line-height:1.8;overflow-wrap:anywhere}
.ui-txt-20 text{font-size:inherit}
@media(prefers-reduced-motion:reduce){
  .ui-txt-20 *,.ui-txt-20 *::before,.ui-txt-20 *::after{animation:none!important;transition:none!important}
  
}
@media(prefers-reduced-motion:reduce){.ui-txt-20,.ui-txt-20::before,.ui-txt-20::after,.ui-txt-20 *,.ui-txt-20 *::before,.ui-txt-20 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
