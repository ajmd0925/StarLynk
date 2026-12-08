// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function TerminalLine({ title = '灵感已就位。', replay = 0, dark = true } = {}) {

  return <div className="ui-txt-18" style={{ '--ink': dark ? '#f6ecff' : '#48256d', '--muted': dark ? '#c5a9d5' : '#846990', '--paper': dark ? '#352147' : '#f4eaf9' }}>
    <div className="terminal" key={replay}><span className="status"><i aria-hidden="true" />文字写入</span><h2 aria-label={title} style={{ '--steps': Math.max(1, Array.from(title).length) }}><span className="prompt" aria-hidden="true">›</span><span className="typing" aria-hidden="true"><span>{title}</span><i className="caret" /></span></h2><p>每一个字，都有自己的位置。</p></div>
    <style>{`
.ui-txt-18{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:12px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-txt-18 *,.ui-txt-18 *::before,.ui-txt-18 *::after{box-sizing:border-box}
.ui-txt-18 h2,.ui-txt-18 p{margin:0}
.ui-txt-18 h2{font-size:clamp(24px,3.4vw,42px);font-weight:750;line-height:1.5;text-wrap:balance;text-align:center;overflow-wrap:anywhere}
.ui-txt-18 :focus-visible{outline:2px solid #c481fb;outline-offset:6px;border-radius:3px}

.ui-txt-18 .terminal{max-width:100%;width:fit-content}
.ui-txt-18 .status{display:flex;align-items:center;gap:7px;color:var(--muted);font-size:9px;letter-spacing:.2em;margin-bottom:18px}
.ui-txt-18 .status i{width:5px;height:5px;border-radius:50%;background:#b7cdad}
.ui-txt-18 h2{display:flex;align-items:baseline;gap:10px;font-family:ui-monospace,'SFMono-Regular',monospace;font-size:clamp(22px,3.2vw,38px);font-weight:550;line-height:1.6;white-space:nowrap;text-wrap:nowrap}
.ui-txt-18 .prompt{color:#b58bd3}
.ui-txt-18 .typing{display:block;position:relative;max-width:100%}
.ui-txt-18 .typing>span{display:block;clip-path:inset(0 100% 0 0);animation:ui-txt-18-type 1.25s .2s steps(var(--steps),end) forwards}
.ui-txt-18 .caret{position:absolute;left:0;top:17%;height:66%;width:2px;background:#d7afea;animation:ui-txt-18-caret 1.25s .2s steps(var(--steps),end) forwards,ui-txt-18-hide .25s 1.65s forwards}
.ui-txt-18 p{font-size:10px;color:var(--muted);letter-spacing:.08em;margin-top:15px}
@keyframes ui-txt-18-type{to{clip-path:inset(0 0 0 0)}}
@keyframes ui-txt-18-caret{to{left:100%}}
@keyframes ui-txt-18-hide{to{opacity:0}}

.ui-txt-18 h2{white-space:normal;text-wrap:balance;min-width:0} .ui-txt-18 .typing{min-width:0;overflow-wrap:anywhere} .ui-txt-18 .typing>span{white-space:normal} .ui-txt-18 .caret{display:none} .ui-txt-18 .status{font-size:11px} .ui-txt-18 p{font-size:11px;line-height:1.8}
@media(prefers-reduced-motion:reduce){
  .ui-txt-18 *,.ui-txt-18 *::before,.ui-txt-18 *::after{animation:none!important;transition:none!important}
  .ui-txt-18 .typing>span{clip-path:none}.ui-txt-18 .caret{display:none}
}
@media(prefers-reduced-motion:reduce){.ui-txt-18,.ui-txt-18::before,.ui-txt-18::after,.ui-txt-18 *,.ui-txt-18 *::before,.ui-txt-18 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
