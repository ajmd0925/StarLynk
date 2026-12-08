// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function EditorialNote({ title = '小想法，也有回声。', note = '把值得留住的一刻，写在这里。', label = '灵感札记', dark = true } = {}) {

  return <div className="ui-txt-11" style={{ '--ink': dark ? '#f6ecff' : '#48256d', '--muted': dark ? '#c5a9d5' : '#846990', '--paper': dark ? '#352147' : '#f4eaf9' }}>
    <div className="editorial"><span className="label">{label}</span><div className="copy"><h2>{title}</h2><p>{note}</p></div><span className="endmark" aria-hidden="true">✳</span></div>
    <style>{`
.ui-txt-11{display:grid;place-items:center;position:relative;width:100%;height:100%;min-width:0;padding:12px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--ink)}
.ui-txt-11 *,.ui-txt-11 *::before,.ui-txt-11 *::after{box-sizing:border-box}
.ui-txt-11 h2,.ui-txt-11 p{margin:0}
.ui-txt-11 h2{font-size:clamp(24px,3.4vw,42px);font-weight:750;line-height:1.5;text-wrap:balance;text-align:center;overflow-wrap:anywhere}
.ui-txt-11 :focus-visible{outline:2px solid #c481fb;outline-offset:6px;border-radius:3px}

.ui-txt-11{container-type:inline-size}
.ui-txt-11 .editorial{width:100%;max-width:420px;position:relative;padding:4px 12px;border-left:2px solid #b78bcb}
.ui-txt-11 .label{display:block;font-size:10px;letter-spacing:.25em;color:var(--muted);margin-bottom:14px}
.ui-txt-11 h2{text-align:left;font-size:clamp(20px,8cqw,34px);font-weight:600;line-height:1.65}
.ui-txt-11 p{font-size:12px;color:var(--muted);line-height:1.9;margin-top:12px;padding-right:18px}
.ui-txt-11 .endmark{display:block;color:#bd8dcf;font-size:16px;margin-top:12px}

.ui-txt-11 .editorial{padding:6px 18px;border-left-width:3px} .ui-txt-11 .label{font-size:11px;letter-spacing:.18em} .ui-txt-11 p{font-size:13px;overflow-wrap:anywhere}
@media(prefers-reduced-motion:reduce){
  .ui-txt-11 *,.ui-txt-11 *::before,.ui-txt-11 *::after{animation:none!important;transition:none!important}
  
}
@media(prefers-reduced-motion:reduce){.ui-txt-11,.ui-txt-11::before,.ui-txt-11::after,.ui-txt-11 *,.ui-txt-11 *::before,.ui-txt-11 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
