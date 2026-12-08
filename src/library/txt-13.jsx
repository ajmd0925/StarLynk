// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function VerticalPoem({ lines = ['把日常写成诗', '让灵感慢慢来'], seal = '原创', dark = true } = {}) {

  return <div className="ui-txt-13" style={{ '--ink': dark ? '#f6ecff' : '#48256d', '--muted': dark ? '#c5a9d5' : '#846990', '--paper': dark ? '#352147' : '#f4eaf9' }}>
    <div className="poem"><div className="columns" aria-label={lines.join('，')}>{lines.map((line, index) => <p key={index} aria-hidden="true">{line}</p>)}</div><span className="seal">{seal}</span></div>
    <style>{`
.ui-txt-13{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:12px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-txt-13 *,.ui-txt-13 *::before,.ui-txt-13 *::after{box-sizing:border-box}
.ui-txt-13 h2,.ui-txt-13 p{margin:0}
.ui-txt-13 h2{font-size:clamp(24px,3.4vw,42px);font-weight:750;line-height:1.5;text-wrap:balance;text-align:center;overflow-wrap:anywhere}
.ui-txt-13 :focus-visible{outline:2px solid #c481fb;outline-offset:6px;border-radius:3px}

.ui-txt-13{container-type:size}
.ui-txt-13 .poem{display:flex;flex-direction:row-reverse;align-items:flex-end;gap:22px;padding:8px 0;max-width:100%}
.ui-txt-13 .columns{display:flex;flex-direction:row-reverse;gap:17px}
.ui-txt-13 .columns p{writing-mode:vertical-rl;font-family:ui-serif,'Songti SC','STSong',serif;font-size:clamp(16px,9cqh,28px);line-height:1.6;letter-spacing:.22em}
.ui-txt-13 .columns p:nth-child(even){padding-top:18px;color:var(--muted)}
.ui-txt-13 .seal{writing-mode:vertical-rl;border:1px solid #b76f8e;padding:5px 2px;color:#c981a0;border-radius:2px;font-family:ui-serif,serif;font-size:11px;letter-spacing:.18em}

.ui-txt-13 .poem{gap:16px;overflow:auto;max-height:100%} .ui-txt-13 .columns{gap:14px;max-height:100%} .ui-txt-13 .columns p{max-height:240px;overflow-wrap:anywhere} .ui-txt-13 .seal{flex:none;color:#a24b70}
@media(prefers-reduced-motion:reduce){
  .ui-txt-13 *,.ui-txt-13 *::before,.ui-txt-13 *::after{animation:none!important;transition:none!important}
  
}
@media(prefers-reduced-motion:reduce){.ui-txt-13,.ui-txt-13::before,.ui-txt-13::after,.ui-txt-13 *,.ui-txt-13 *::before,.ui-txt-13 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
