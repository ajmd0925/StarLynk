// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useId } from 'react';

export default function GradientOutline({ title = '让灵感有轮廓', dark = true } = {}) {
  const gradientId = `outline-${useId().replace(/:/g, "")}`;
  return <div className="ui-txt-06" style={{ '--ink': dark ? '#f6ecff' : '#48256d', '--muted': dark ? '#c5a9d5' : '#846990', '--paper': dark ? '#352147' : '#f4eaf9' }}>
    <svg className="outline-type" viewBox="0 0 420 110" role="img" aria-label={title}>
      <defs><linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ed9dce" /><stop offset=".5" stopColor="#b088f5" /><stop offset="1" stopColor="#7b5bdd" /></linearGradient></defs>
      <text x="210" y="73" textAnchor="middle" fontSize={Math.min(54, 372 / Math.max(1, Array.from(title).length))} stroke={`url(#${gradientId})`} aria-hidden="true">{title}</text>
    </svg>
    <style>{`
.ui-txt-06{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:12px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-txt-06 *,.ui-txt-06 *::before,.ui-txt-06 *::after{box-sizing:border-box}
.ui-txt-06 h2,.ui-txt-06 p{margin:0}
.ui-txt-06 h2{font-size:clamp(24px,3.4vw,42px);font-weight:750;line-height:1.5;text-wrap:balance;text-align:center;overflow-wrap:anywhere}
.ui-txt-06 :focus-visible{outline:2px solid #c481fb;outline-offset:6px;border-radius:3px}

.ui-txt-06 .outline-type{display:block;width:100%;max-width:480px;overflow:visible}
.ui-txt-06 text{font-family:inherit;font-weight:800;fill:transparent;stroke-width:1.2;paint-order:stroke;stroke-linejoin:round}

.ui-txt-06 text{fill:color-mix(in srgb,var(--ink) 7%,transparent);stroke-width:1.4} .ui-txt-06 .outline-type{filter:drop-shadow(0 2px 4px #8452a518)}
@media(prefers-reduced-motion:reduce){
  .ui-txt-06 *,.ui-txt-06 *::before,.ui-txt-06 *::after{animation:none!important;transition:none!important}
  
}
@media(prefers-reduced-motion:reduce){.ui-txt-06,.ui-txt-06::before,.ui-txt-06::after,.ui-txt-06 *,.ui-txt-06 *::before,.ui-txt-06 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
