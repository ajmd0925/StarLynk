// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function MistResolve({ title = '朦胧之后，灵感清晰。', replay = 0, dark = true } = {}) {

  return <div className="ui-txt-07" style={{ '--ink': dark ? '#f6ecff' : '#48256d', '--muted': dark ? '#c5a9d5' : '#846990', '--paper': dark ? '#352147' : '#f4eaf9' }}>
    <div className="resolve" key={replay}><span className="eyebrow">由远及近</span><h2>{title}</h2><span className="rule" aria-hidden="true" /></div>
    <style>{`
.ui-txt-07{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:12px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-txt-07 *,.ui-txt-07 *::before,.ui-txt-07 *::after{box-sizing:border-box}
.ui-txt-07 h2,.ui-txt-07 p{margin:0}
.ui-txt-07 h2{font-size:clamp(24px,3.4vw,42px);font-weight:750;line-height:1.5;text-wrap:balance;text-align:center;overflow-wrap:anywhere}
.ui-txt-07 :focus-visible{outline:2px solid #c481fb;outline-offset:6px;border-radius:3px}

.ui-txt-07 .resolve{width:100%;max-width:440px;text-align:center}
.ui-txt-07 .eyebrow{display:block;color:var(--muted);font-size:10px;letter-spacing:.35em;margin-bottom:18px}
.ui-txt-07 h2{animation:ui-txt-07-resolve 1.1s cubic-bezier(.2,.6,.2,1) both}
.ui-txt-07 .rule{display:block;width:36px;height:2px;margin:22px auto 0;background:#c481fb;animation:ui-txt-07-resolve .6s .4s both}
@keyframes ui-txt-07-resolve{from{filter:blur(12px);opacity:0;transform:scale(1.04)}to{filter:blur(0);opacity:1;transform:scale(1)}}

.ui-txt-07 .eyebrow{font-size:11px;letter-spacing:.22em} .ui-txt-07 h2{animation-duration:.85s} .ui-txt-07 .rule{width:48px;animation-delay:.25s}
@media(prefers-reduced-motion:reduce){
  .ui-txt-07 *,.ui-txt-07 *::before,.ui-txt-07 *::after{animation:none!important;transition:none!important}
  .ui-txt-07 h2,.ui-txt-07 .rule{filter:none;opacity:1;transform:none}
}
@media(prefers-reduced-motion:reduce){.ui-txt-07,.ui-txt-07::before,.ui-txt-07::after,.ui-txt-07 *,.ui-txt-07 *::before,.ui-txt-07 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
