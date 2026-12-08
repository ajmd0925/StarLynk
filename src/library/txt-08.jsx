// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function InkUnderline({ title = '值得，认真标记。', replay = 0, dark = true } = {}) {

  return <div className="ui-txt-08" style={{ '--ink': dark ? '#f6ecff' : '#48256d', '--muted': dark ? '#c5a9d5' : '#846990', '--paper': dark ? '#352147' : '#f4eaf9' }}>
    <h2 key={replay}><span className="ink-word">{title}<svg viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true"><path d="M4 10C70 2 183 5 294 8M20 15C91 9 190 10 271 13" pathLength="1" /></svg></span></h2>
    <style>{`
.ui-txt-08{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:12px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-txt-08 *,.ui-txt-08 *::before,.ui-txt-08 *::after{box-sizing:border-box}
.ui-txt-08 h2,.ui-txt-08 p{margin:0}
.ui-txt-08 h2{font-size:clamp(24px,3.4vw,42px);font-weight:750;line-height:1.5;text-wrap:balance;text-align:center;overflow-wrap:anywhere}
.ui-txt-08 :focus-visible{outline:2px solid #c481fb;outline-offset:6px;border-radius:3px}

.ui-txt-08 h2{font-weight:650;padding-bottom:16px}
.ui-txt-08 .ink-word{position:relative;display:inline-block;max-width:100%}
.ui-txt-08 svg{position:absolute;left:0;bottom:-13px;width:100%;height:18px;overflow:visible}
.ui-txt-08 path{fill:none;stroke:#d98cbc;stroke-width:2.5;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;animation:ui-txt-08-ink .85s .15s cubic-bezier(.2,.7,.3,1) forwards}
@keyframes ui-txt-08-ink{to{stroke-dashoffset:0}}

.ui-txt-08 h2{line-height:1.65} .ui-txt-08 svg{bottom:-9px;height:15px} .ui-txt-08 path{stroke:#b767a0;stroke-width:2.2}
@media(prefers-reduced-motion:reduce){
  .ui-txt-08 *,.ui-txt-08 *::before,.ui-txt-08 *::after{animation:none!important;transition:none!important}
  .ui-txt-08 path{stroke-dashoffset:0}
}
@media(prefers-reduced-motion:reduce){.ui-txt-08,.ui-txt-08::before,.ui-txt-08::after,.ui-txt-08 *,.ui-txt-08 *::before,.ui-txt-08 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
