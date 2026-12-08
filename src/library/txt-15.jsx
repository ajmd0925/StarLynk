// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function HorizonType({ title = '光影之间', dark = true } = {}) {

  return <div className="ui-txt-15" style={{ '--ink': dark ? '#f6ecff' : '#48256d', '--muted': dark ? '#c5a9d5' : '#846990', '--paper': dark ? '#352147' : '#f4eaf9' }}>
    <div className="horizon"><h2 tabIndex={0}>{title}</h2><span className="caption">日与夜，恰好相逢</span></div>
    <style>{`
.ui-txt-15{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:12px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-txt-15 *,.ui-txt-15 *::before,.ui-txt-15 *::after{box-sizing:border-box}
.ui-txt-15 h2,.ui-txt-15 p{margin:0}
.ui-txt-15 h2{font-size:clamp(24px,3.4vw,42px);font-weight:750;line-height:1.5;text-wrap:balance;text-align:center;overflow-wrap:anywhere}
.ui-txt-15 :focus-visible{outline:2px solid #c481fb;outline-offset:6px;border-radius:3px}

.ui-txt-15 .horizon{text-align:center;width:100%;max-width:440px}
.ui-txt-15 h2{font-size:clamp(34px,5vw,66px);font-weight:900;line-height:1.2;letter-spacing:.06em;padding:.08em 0;background:linear-gradient(to bottom,var(--ink) 0 49%,#af75c6 49% 51%,#9264b5 51% 100%);color:transparent;background-clip:text;transition:background-position .35s;background-size:100% 115%;background-position:0 50%}
.ui-txt-15 h2:is(:hover,:focus-visible){background-position:0 100%}
.ui-txt-15 .caption{display:block;margin-top:20px;color:var(--muted);font-size:10px;letter-spacing:.3em}

.ui-txt-15 h2{line-height:1.4;letter-spacing:.03em} .ui-txt-15 .caption{font-size:11px;letter-spacing:.18em;line-height:1.8;overflow-wrap:anywhere}
@media(prefers-reduced-motion:reduce){
  .ui-txt-15 *,.ui-txt-15 *::before,.ui-txt-15 *::after{animation:none!important;transition:none!important}
  
}
@media(prefers-reduced-motion:reduce){.ui-txt-15,.ui-txt-15::before,.ui-txt-15::after,.ui-txt-15 *,.ui-txt-15 *::before,.ui-txt-15 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
