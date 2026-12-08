// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function FoilEmboss({ title = '细节，自有光泽。', caption = '认真打磨每一处微小', dark = true } = {}) {

  return <div className="ui-txt-19" style={{ '--ink': dark ? '#f6ecff' : '#48256d', '--muted': dark ? '#c5a9d5' : '#846990', '--paper': dark ? '#352147' : '#f4eaf9' }}>
    <div className="foil" style={{ '--highlight': dark ? '#ffffff55' : '#ffffff', '--shadow': dark ? '#160c2480' : '#9570aa66' }}><span className="diamond" aria-hidden="true">◇</span><h2>{title}</h2><p>{caption}</p></div>
    <style>{`
.ui-txt-19{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:12px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-txt-19 *,.ui-txt-19 *::before,.ui-txt-19 *::after{box-sizing:border-box}
.ui-txt-19 h2,.ui-txt-19 p{margin:0}
.ui-txt-19 h2{font-size:clamp(24px,3.4vw,42px);font-weight:750;line-height:1.5;text-wrap:balance;text-align:center;overflow-wrap:anywhere}
.ui-txt-19 :focus-visible{outline:2px solid #c481fb;outline-offset:6px;border-radius:3px}

.ui-txt-19{container-type:inline-size}
.ui-txt-19 .foil{text-align:center;max-width:460px;padding:14px 0;width:100%}
.ui-txt-19 .diamond{display:block;font-size:22px;color:#bd9bcf;margin-bottom:14px}
.ui-txt-19 h2{font-family:ui-serif,'Songti SC','STSong',serif;font-size:clamp(24px,9cqw,46px);font-weight:650;letter-spacing:.05em;color:var(--ink);text-shadow:0 1px 0 var(--highlight),0 -1px 0 var(--shadow);background:linear-gradient(165deg,var(--ink) 20%,var(--muted) 48%,var(--ink) 65%);background-clip:text;-webkit-text-fill-color:transparent}
.ui-txt-19 p{font-size:10px;letter-spacing:.24em;color:var(--muted);margin-top:18px}

.ui-txt-19 .diamond{font-size:26px;margin-bottom:12px} .ui-txt-19 p{font-size:11px;line-height:1.8;letter-spacing:.15em} .ui-txt-19 h2{line-height:1.6}
@media(prefers-reduced-motion:reduce){
  .ui-txt-19 *,.ui-txt-19 *::before,.ui-txt-19 *::after{animation:none!important;transition:none!important}
  
}
@media(prefers-reduced-motion:reduce){.ui-txt-19,.ui-txt-19::before,.ui-txt-19::after,.ui-txt-19 *,.ui-txt-19 *::before,.ui-txt-19 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
