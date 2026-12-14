// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState, useId } from 'react';

export default function NotificationBanner({ appName = '随记', title = '灵感已到达', message = '给此刻留一句话，晚一点再慢慢展开。', time = '现在', dark = false } = {}) {

  const [visible, setVisible] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  return <div className="ui-card-49" data-dark={dark}>
    <div className="sl-demo">{visible ? <article className="sl-banner" aria-label={appName + '通知'}><div className="sl-meta"><span className="sl-app-icon" aria-hidden="true"><i/><i/></span><span>{appName}</span><time>{time}</time><button type="button" className="sl-close" aria-label="关闭通知横幅" onClick={() => { setVisible(false); setExpanded(false); }}>×</button></div><button type="button" className="sl-body" aria-expanded={expanded} aria-controls={id} onClick={() => setExpanded(!expanded)}><strong>{title}</strong><span>{message}</span><small>{expanded ? '轻触收起' : '轻触展开'}<b aria-hidden="true">{expanded ? '−' : '+'}</b></small></button><p className="sl-detail" id={id} hidden={!expanded}>这条灵感已为你保留，随时可以回来继续。</p></article> : <button type="button" className="sl-restore" onClick={() => setVisible(true)}>重新显示通知</button>}<span className="sl-sr" role="status">{visible ? '通知已显示' : '通知已关闭'}</span></div>
    <style>{`/* Neutral defaults are local: override --color-1…6 on this root via inline style
   or a more specific host selector. --site-stage remains owned by the host;
   the transparent root never paints a stage or inherits the site's purple palette. */
.ui-card-49{--color-1:#fff;--color-2:#f2f2f7;--color-3:#d1d1d6;--color-4:#8e8e93;--color-5:#2c2c2e;--color-6:#1c1c1e;--sl-ink:var(--color-6);--sl-paper:var(--color-1);--sl-soft:var(--color-2);--sl-muted:#636366;--sl-line:color-mix(in srgb,var(--color-4) 28%,transparent);position:relative;display:grid;place-items:center;width:100%;height:100%;min-width:0;min-height:0;padding:20px;box-sizing:border-box;background:transparent;color:var(--sl-ink);font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;isolation:isolate}
.ui-card-49[data-dark="true"]{--sl-ink:var(--color-1);--sl-paper:var(--color-6);--sl-soft:var(--color-5);--sl-muted:#b5b5ba}
.ui-card-49 *,.ui-card-49 *::before,.ui-card-49 *::after{box-sizing:border-box}
.ui-card-49 button,.ui-card-49 input{font:inherit;color:inherit}
.ui-card-49 button{cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-card-49 button:disabled,.ui-card-49 input:disabled{opacity:.4;cursor:not-allowed}
.ui-card-49 :focus-visible{outline:2px solid var(--sl-ink);outline-offset:4px}
.ui-card-49 h2,.ui-card-49 h3,.ui-card-49 p{margin:0;overflow-wrap:anywhere}
.ui-card-49 .sl-muted{color:var(--sl-muted);font-size:12px}
.ui-card-49 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-card-49 .sl-demo{width:min(330px,100%)}.ui-card-49 .sl-banner{padding:12px 15px;border:1px solid var(--sl-line);border-radius:24px;background:color-mix(in srgb,var(--sl-paper) 92%,transparent);backdrop-filter:blur(22px);box-shadow:0 8px 25px #00000012,inset 0 1px 0 #ffffff18;animation:sl-card-49-arrive .38s cubic-bezier(.2,.9,.25,1) both}.ui-card-49 .sl-meta{display:flex;align-items:center;gap:8px;min-width:0;color:var(--sl-muted);font-size:11px}.ui-card-49 .sl-meta>span:not(.sl-app-icon){min-width:0;overflow-wrap:anywhere}.ui-card-49 time{margin-left:auto;white-space:nowrap}.ui-card-49 .sl-app-icon{display:grid;align-content:center;gap:3px;flex:none;width:24px;height:24px;padding:6px;border-radius:7px;background:var(--sl-ink)}.ui-card-49 .sl-app-icon i{height:2px;border-radius:1px;background:var(--sl-paper)}.ui-card-49 .sl-app-icon i:last-child{width:65%}.ui-card-49 .sl-close{display:grid;place-items:center;flex:none;width:32px;height:32px;margin:-4px -7px -4px 0;padding:0;border:0;border-radius:50%;background:transparent;color:var(--sl-muted);font-size:21px}
.ui-card-49 .sl-body{display:grid;gap:4px;width:100%;padding:10px 0 0;border:0;border-radius:8px;background:transparent;text-align:left}.ui-card-49 strong{font-size:14px;font-weight:650;overflow-wrap:anywhere}.ui-card-49 .sl-body>span{font-size:12px;line-height:1.65;overflow-wrap:anywhere}.ui-card-49 small{display:flex;align-items:center;justify-content:space-between;font-size:10px;font-weight:400;color:var(--sl-muted);margin-top:3px}.ui-card-49 small b{font-size:16px;font-weight:400}.ui-card-49 .sl-detail{font-size:12px;line-height:1.7;color:var(--sl-muted);border-top:1px solid var(--sl-line);padding-top:9px;margin-top:9px}.ui-card-49 .sl-restore{display:block;min-height:44px;margin:auto;padding:10px 20px;border:1px solid var(--sl-line);border-radius:99px;background:var(--sl-soft)}.ui-card-49 .sl-close:hover{background:var(--sl-soft)}
@keyframes sl-card-49-arrive{from{transform:translateY(-12px) scale(.98);opacity:0}to{transform:translateY(0) scale(1);opacity:1}}
@media(prefers-reduced-motion:reduce){.ui-card-49,.ui-card-49::before,.ui-card-49::after,.ui-card-49 *,.ui-card-49 *::before,.ui-card-49 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
