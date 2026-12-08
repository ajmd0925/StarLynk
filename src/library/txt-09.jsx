// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function StackedDepth({ title = '想象有层次', dark = true } = {}) {

  return <div className="ui-txt-09" style={{ '--ink': dark ? '#f6ecff' : '#48256d', '--muted': dark ? '#c5a9d5' : '#846990', '--paper': dark ? '#352147' : '#f4eaf9' }}>
    <h2 className="depth" tabIndex={0}>{title}</h2>
    <style>{`
.ui-txt-09{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:12px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-txt-09 *,.ui-txt-09 *::before,.ui-txt-09 *::after{box-sizing:border-box}
.ui-txt-09 h2,.ui-txt-09 p{margin:0}
.ui-txt-09 h2{font-size:clamp(24px,3.4vw,42px);font-weight:750;line-height:1.5;text-wrap:balance;text-align:center;overflow-wrap:anywhere}
.ui-txt-09 :focus-visible{outline:2px solid #c481fb;outline-offset:6px;border-radius:3px}

.ui-txt-09 .depth{font-size:clamp(28px,4vw,52px);font-weight:900;line-height:1.4;letter-spacing:.02em;color:var(--ink);text-shadow:1px 1px #a775c2,2px 2px #a775c2,3px 3px #8452a5,4px 4px #8452a5,5px 5px #653985,6px 6px #653985,9px 11px 0 #44245f22;transition:text-shadow .3s}
.ui-txt-09 .depth:is(:hover,:focus-visible){text-shadow:1px 1px #a775c2,2px 2px #8452a5,3px 3px #653985,5px 6px 0 #44245f22}

.ui-txt-09 .depth{padding:0 10px 12px;text-wrap:balance} .ui-txt-09 .depth:focus-visible{outline-offset:2px}
@media(prefers-reduced-motion:reduce){
  .ui-txt-09 *,.ui-txt-09 *::before,.ui-txt-09 *::after{animation:none!important;transition:none!important}
  
}
@media(prefers-reduced-motion:reduce){.ui-txt-09,.ui-txt-09::before,.ui-txt-09::after,.ui-txt-09 *,.ui-txt-09 *::before,.ui-txt-09 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
