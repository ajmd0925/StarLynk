// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function IndexedTitle({ title = '灵感档案', index = '08', label = '此刻，值得收藏', dark = true } = {}) {

  return <div className="ui-txt-16" style={{ '--ink': dark ? '#f6ecff' : '#48256d', '--muted': dark ? '#c5a9d5' : '#846990', '--paper': dark ? '#352147' : '#f4eaf9' }}>
    <div className="indexed"><div className="topline"><span>灵感索引</span><span className="number">{index}</span></div><h2>{title}</h2><div className="baseline"><span aria-hidden="true">＋</span><p>{label}</p><span aria-hidden="true">↗</span></div></div>
    <style>{`
.ui-txt-16{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:12px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-txt-16 *,.ui-txt-16 *::before,.ui-txt-16 *::after{box-sizing:border-box}
.ui-txt-16 h2,.ui-txt-16 p{margin:0}
.ui-txt-16 h2{font-size:clamp(24px,3.4vw,42px);font-weight:750;line-height:1.5;text-wrap:balance;text-align:center;overflow-wrap:anywhere}
.ui-txt-16 :focus-visible{outline:2px solid #c481fb;outline-offset:6px;border-radius:3px}

.ui-txt-16 .indexed{width:100%;max-width:380px}
.ui-txt-16 .topline{display:flex;align-items:center;justify-content:space-between;font-size:10px;letter-spacing:.18em;color:var(--muted)}
.ui-txt-16 .number{display:grid;place-items:center;border:1px solid #ac84bc88;border-radius:50%;width:32px;height:32px;font-variant-numeric:tabular-nums;font-size:11px;letter-spacing:0}
.ui-txt-16 h2{text-align:left;font-size:clamp(30px,4.5vw,60px);line-height:1.2;font-weight:800;letter-spacing:-.04em;padding:20px 0 22px}
.ui-txt-16 .baseline{display:flex;align-items:center;justify-content:space-between;gap:10px;border-top:1px solid #ae81c35c;padding-top:12px;color:var(--muted);font-size:10px}
.ui-txt-16 .baseline p{margin-right:auto;letter-spacing:.1em}

.ui-txt-16 .number{flex:none;width:auto;min-width:32px;padding:0 7px;border-radius:999px} .ui-txt-16 .topline{gap:16px} .ui-txt-16 .baseline{font-size:11px} .ui-txt-16 .baseline p{overflow-wrap:anywhere}
@media(prefers-reduced-motion:reduce){
  .ui-txt-16 *,.ui-txt-16 *::before,.ui-txt-16 *::after{animation:none!important;transition:none!important}
  
}
@media(prefers-reduced-motion:reduce){.ui-txt-16,.ui-txt-16::before,.ui-txt-16::after,.ui-txt-16 *,.ui-txt-16 *::before,.ui-txt-16 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
