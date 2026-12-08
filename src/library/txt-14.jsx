// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function GatheredLetters({ title = '让想法靠近', replay = 0, dark = true } = {}) {

  return <div className="ui-txt-14" style={{ '--ink': dark ? '#f6ecff' : '#48256d', '--muted': dark ? '#c5a9d5' : '#846990', '--paper': dark ? '#352147' : '#f4eaf9' }}>
    <div className="gather" key={replay}><span className="bracket" aria-hidden="true">〔</span><h2>{title}</h2><span className="bracket" aria-hidden="true">〕</span></div>
    <style>{`
.ui-txt-14{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:12px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-txt-14 *,.ui-txt-14 *::before,.ui-txt-14 *::after{box-sizing:border-box}
.ui-txt-14 h2,.ui-txt-14 p{margin:0}
.ui-txt-14 h2{font-size:clamp(24px,3.4vw,42px);font-weight:750;line-height:1.5;text-wrap:balance;text-align:center;overflow-wrap:anywhere}
.ui-txt-14 :focus-visible{outline:2px solid #c481fb;outline-offset:6px;border-radius:3px}

.ui-txt-14 .gather{display:flex;align-items:center;justify-content:center;gap:4px;max-width:100%}
.ui-txt-14 h2{font-size:clamp(21px,3vw,38px);font-weight:600;letter-spacing:0;animation:ui-txt-14-gather 1s cubic-bezier(.2,.7,.2,1) both}
.ui-txt-14 .bracket{font-size:30px;font-weight:200;color:#be8cdb;flex-shrink:0}
@keyframes ui-txt-14-gather{from{transform:scale(1.04);filter:blur(1px);opacity:0}to{transform:scale(1);filter:blur(0);opacity:1}}

.ui-txt-14 .gather{gap:8px} .ui-txt-14 h2{min-width:0} .ui-txt-14 .bracket{font-size:34px;opacity:.8}
@media(prefers-reduced-motion:reduce){
  .ui-txt-14 *,.ui-txt-14 *::before,.ui-txt-14 *::after{animation:none!important;transition:none!important}
  .ui-txt-14 h2{letter-spacing:0;filter:none;opacity:1}
}
@media(prefers-reduced-motion:reduce){.ui-txt-14,.ui-txt-14::before,.ui-txt-14::after,.ui-txt-14 *,.ui-txt-14 *::before,.ui-txt-14 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
