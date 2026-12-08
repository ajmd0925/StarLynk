// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function HighlightedPhrase({ prefix = '把', emphasis = '灵感', suffix = '写进日常', dark = true } = {}) {

  return <div className="ui-txt-17" style={{ '--ink': dark ? '#f6ecff' : '#48256d', '--muted': dark ? '#c5a9d5' : '#846990', '--paper': dark ? '#352147' : '#f4eaf9' }}>
    <h2>{prefix}<mark tabIndex={0}>{emphasis}</mark>{suffix}</h2>
    <style>{`
.ui-txt-17{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:12px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-txt-17 *,.ui-txt-17 *::before,.ui-txt-17 *::after{box-sizing:border-box}
.ui-txt-17 h2,.ui-txt-17 p{margin:0}
.ui-txt-17 h2{font-size:clamp(24px,3.4vw,42px);font-weight:750;line-height:1.5;text-wrap:balance;text-align:center;overflow-wrap:anywhere}
.ui-txt-17 :focus-visible{outline:2px solid #c481fb;outline-offset:6px;border-radius:3px}

.ui-txt-17 h2{font-size:clamp(24px,3.3vw,40px);font-weight:600;line-height:1.8}
.ui-txt-17 mark{position:relative;display:inline-block;isolation:isolate;margin:0 .18em;padding:0 .12em;background:none;color:var(--ink)}
.ui-txt-17 mark::before{content:'';position:absolute;z-index:-1;left:0;right:0;bottom:.2em;height:.35em;background:#c394db5c;border-radius:2px;transition:background .28s}
.ui-txt-17 mark:is(:hover,:focus-visible)::before{height:1.1em;background:#c394db88}
.ui-txt-17 mark::after{content:'';position:absolute;right:-2px;bottom:.18em;width:3px;height:.4em;background:#d6a5e8;transform:rotate(-10deg)}

.ui-txt-17 mark{max-width:100%;overflow-wrap:anywhere} .ui-txt-17 mark::before{height:1.1em;transform:scaleY(.31818);transform-origin:bottom;transition:transform .28s,background .28s} .ui-txt-17 mark:is(:hover,:focus-visible)::before{transform:scaleY(1)}
@media(prefers-reduced-motion:reduce){
  .ui-txt-17 *,.ui-txt-17 *::before,.ui-txt-17 *::after{animation:none!important;transition:none!important}
  
}
@media(prefers-reduced-motion:reduce){.ui-txt-17,.ui-txt-17::before,.ui-txt-17::after,.ui-txt-17 *,.ui-txt-17 *::before,.ui-txt-17 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
