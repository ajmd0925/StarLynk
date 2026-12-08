// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function CurtainText({ title = '为灵感，留一道光。', replay = 0, dark = true } = {}) {

  return <div className="ui-txt-10" style={{ '--ink': dark ? '#f6ecff' : '#48256d', '--muted': dark ? '#c5a9d5' : '#846990', '--paper': dark ? '#352147' : '#f4eaf9' }}>
    <div className="reveal" key={replay}><span className="index">开篇 · 01</span><h2>{title}</h2><span className="sweep" aria-hidden="true" /></div>
    <style>{`
.ui-txt-10{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:12px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-txt-10 *,.ui-txt-10 *::before,.ui-txt-10 *::after{box-sizing:border-box}
.ui-txt-10 h2,.ui-txt-10 p{margin:0}
.ui-txt-10 h2{font-size:clamp(24px,3.4vw,42px);font-weight:750;line-height:1.5;text-wrap:balance;text-align:center;overflow-wrap:anywhere}
.ui-txt-10 :focus-visible{outline:2px solid #c481fb;outline-offset:6px;border-radius:3px}

.ui-txt-10 .reveal{position:relative;max-width:440px;padding:12px 0 16px;width:100%}
.ui-txt-10 .index{display:block;font-size:10px;color:var(--muted);letter-spacing:.2em;margin-bottom:14px}
.ui-txt-10 h2{text-align:left;clip-path:inset(0 100% 0 0);animation:ui-txt-10-reveal 1s .1s cubic-bezier(.3,.7,.2,1) forwards}
.ui-txt-10 .sweep{position:absolute;top:0;bottom:0;left:0;width:2px;background:#ce9bec;animation:ui-txt-10-sweep 1.1s cubic-bezier(.3,.7,.2,1) both}
@keyframes ui-txt-10-reveal{to{clip-path:inset(0 0 0 0)}}
@keyframes ui-txt-10-sweep{0%{transform:translateX(0);opacity:0}10%{opacity:1}90%{opacity:1}100%{transform:translateX(100%);opacity:0}}

.ui-txt-10 .index{font-size:11px} .ui-txt-10 .sweep{width:100%;background:none} .ui-txt-10 .sweep::before{content:"";display:block;width:2px;height:100%;background:#ce9bec}
@media(prefers-reduced-motion:reduce){
  .ui-txt-10 *,.ui-txt-10 *::before,.ui-txt-10 *::after{animation:none!important;transition:none!important}
  .ui-txt-10 h2{clip-path:none}.ui-txt-10 .sweep{display:none}
}
@media(prefers-reduced-motion:reduce){.ui-txt-10,.ui-txt-10::before,.ui-txt-10::after,.ui-txt-10 *,.ui-txt-10 *::before,.ui-txt-10 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
