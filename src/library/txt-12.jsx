// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function FoldedLines({ lines = ['把想象展开', '让美好发生'], replay = 0, dark = true } = {}) {

  return <div className="ui-txt-12" style={{ '--ink': dark ? '#f6ecff' : '#48256d', '--muted': dark ? '#c5a9d5' : '#846990', '--paper': dark ? '#352147' : '#f4eaf9' }}>
    <h2 className="folded" key={replay} aria-label={lines.join('，')}>{lines.map((line, index) => <span className="line" key={index} aria-hidden="true"><span style={{ animationDelay: `${Math.min(600, index * 180)}ms` }}>{line}</span></span>)}</h2>
    <style>{`
.ui-txt-12{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:12px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-txt-12 *,.ui-txt-12 *::before,.ui-txt-12 *::after{box-sizing:border-box}
.ui-txt-12 h2,.ui-txt-12 p{margin:0}
.ui-txt-12 h2{font-size:clamp(24px,3.4vw,42px);font-weight:750;line-height:1.5;text-wrap:balance;text-align:center;overflow-wrap:anywhere}
.ui-txt-12 :focus-visible{outline:2px solid #c481fb;outline-offset:6px;border-radius:3px}

.ui-txt-12 .folded{font-size:clamp(27px,3.8vw,48px);font-weight:800;text-align:left;line-height:1.45}
.ui-txt-12 .line{display:block;overflow:hidden;padding-right:.1em;perspective:450px}
.ui-txt-12 .line>span{display:block;transform-origin:center top;animation:ui-txt-12-fold .8s cubic-bezier(.16,1,.3,1) both}
.ui-txt-12 .line:nth-child(even){color:#ba8bdb}
@keyframes ui-txt-12-fold{from{transform:translateY(105%) rotateX(-32deg);opacity:.3}to{transform:translateY(0) rotateX(0);opacity:1}}

.ui-txt-12 .folded{max-width:100%;line-height:1.55} .ui-txt-12 .line{padding-bottom:.08em} .ui-txt-12 .line:nth-child(even){color:var(--muted)}
@media(prefers-reduced-motion:reduce){
  .ui-txt-12 *,.ui-txt-12 *::before,.ui-txt-12 *::after{animation:none!important;transition:none!important}
  .ui-txt-12 .line>span{transform:none;opacity:1}
}
@media(prefers-reduced-motion:reduce){.ui-txt-12,.ui-txt-12::before,.ui-txt-12::after,.ui-txt-12 *,.ui-txt-12 *::before,.ui-txt-12 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
