// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState } from 'react';

export default function GroupedSettings({ title = '偏好设置', defaultNotifications = true, defaultPreview = false, dark = false } = {}) {

  const [notifications, setNotifications] = useState(defaultNotifications);
  const [preview, setPreview] = useState(defaultPreview);
  const [wirelessOnly, setWirelessOnly] = useState(true);
  return <div className="ui-cmp-45" data-dark={dark}>
    <section className="sl-settings" aria-label={title}><h3>{title}</h3>
      <ul className="sl-group"><li><span className="sl-icon" aria-hidden="true"><i/></span><span className="sl-label">接收通知</span><button className="sl-switch" type="button" role="switch" aria-label="接收通知" aria-checked={notifications} onClick={() => setNotifications(!notifications)}><span/></button></li><li><span className="sl-icon sl-outline" aria-hidden="true"><i/></span><span className="sl-label">显示预览</span><button className="sl-switch" type="button" role="switch" aria-label="显示预览" aria-checked={preview} onClick={() => setPreview(!preview)}><span/></button></li></ul>
      <ul className="sl-group"><li><button className="sl-detail" type="button" aria-label="切换同步网络" onClick={() => setWirelessOnly(!wirelessOnly)}><span className="sl-icon sl-sync" aria-hidden="true">↕</span><span className="sl-label">同步方式</span><span className="sl-value">{wirelessOnly ? '仅无线网络' : '所有网络'}</span><span aria-hidden="true">›</span></button></li></ul>
      <p className="sl-muted" role="status">{notifications ? '允许通知' : '通知已静音'} · {preview ? '显示内容预览' : '内容保持私密'}</p>
    </section>
    <style>{`/* Neutral defaults are local: override --color-1…6 on this root via inline style
   or a more specific host selector. --site-stage remains owned by the host;
   the transparent root never paints a stage or inherits the site's purple palette. */
.ui-cmp-45{--color-1:#fff;--color-2:#f2f2f7;--color-3:#d1d1d6;--color-4:#8e8e93;--color-5:#2c2c2e;--color-6:#1c1c1e;--sl-ink:var(--color-6);--sl-paper:var(--color-1);--sl-soft:var(--color-2);--sl-muted:#636366;--sl-line:color-mix(in srgb,var(--color-4) 28%,transparent);position:relative;display:grid;place-items:center;width:100%;height:100%;min-width:0;min-height:0;padding:20px;box-sizing:border-box;background:transparent;color:var(--sl-ink);font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;isolation:isolate}
.ui-cmp-45[data-dark="true"]{--sl-ink:var(--color-1);--sl-paper:var(--color-6);--sl-soft:var(--color-5);--sl-muted:#b5b5ba}
.ui-cmp-45 *,.ui-cmp-45 *::before,.ui-cmp-45 *::after{box-sizing:border-box}
.ui-cmp-45 button,.ui-cmp-45 input{font:inherit;color:inherit}
.ui-cmp-45 button{cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-cmp-45 button:disabled,.ui-cmp-45 input:disabled{opacity:.4;cursor:not-allowed}
.ui-cmp-45 :focus-visible{outline:2px solid var(--sl-ink);outline-offset:4px}
.ui-cmp-45 h2,.ui-cmp-45 h3,.ui-cmp-45 p{margin:0;overflow-wrap:anywhere}
.ui-cmp-45 .sl-muted{color:var(--sl-muted);font-size:12px}
.ui-cmp-45 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-cmp-45 .sl-settings{width:min(310px,100%)}.ui-cmp-45 h3{margin:0 12px 10px;font-size:12px;font-weight:500;color:var(--sl-muted)}.ui-cmp-45 ul{padding:0;margin:0;list-style:none}
.ui-cmp-45 .sl-group{overflow:hidden;border-radius:18px;background:var(--sl-paper);box-shadow:0 0 0 1px var(--sl-line),0 3px 10px #00000006}.ui-cmp-45 .sl-group+.sl-group{margin-top:12px}
.ui-cmp-45 li{position:relative;display:flex;align-items:center;gap:10px;min-height:48px;padding:0 12px}.ui-cmp-45 li+li::before{content:'';position:absolute;top:0;left:48px;right:0;height:1px;background:var(--sl-line);transform:scaleY(.5)}
.ui-cmp-45 .sl-icon{display:grid;place-items:center;flex:none;width:26px;height:26px;border-radius:7px;background:var(--sl-soft);color:var(--sl-ink)}.ui-cmp-45 .sl-icon i{width:10px;height:12px;border-radius:4px 4px 2px 2px;background:currentColor}.ui-cmp-45 .sl-outline i{width:13px;height:10px;border:1.5px solid currentColor;border-radius:3px;background:none}.ui-cmp-45 .sl-sync{font-size:18px}
.ui-cmp-45 .sl-label{flex:1;min-width:0;overflow-wrap:anywhere;font-size:13px}.ui-cmp-45 .sl-switch{position:relative;flex:none;width:45px;height:44px;padding:0;border:0;border-radius:99px;background:transparent}.ui-cmp-45 .sl-switch::before{content:'';position:absolute;inset:8px 0;border-radius:99px;background:var(--sl-soft);box-shadow:inset 0 0 0 1px var(--sl-line);transition:background .2s}.ui-cmp-45 .sl-switch>span{position:absolute;top:11px;left:3px;width:22px;height:22px;border-radius:50%;background:var(--color-1);box-shadow:0 1px 3px #0003;transition:transform .35s cubic-bezier(.22,1.3,.4,1)}.ui-cmp-45 .sl-switch[aria-checked="true"]::before{background:var(--sl-ink)}.ui-cmp-45 .sl-switch[aria-checked="true"]>span{transform:translateX(17px)}.ui-cmp-45[data-dark="true"] .sl-switch[aria-checked="true"]>span{background:var(--color-6)}
.ui-cmp-45 .sl-detail{display:flex;align-items:center;gap:10px;width:100%;min-height:48px;padding:0;border:0;background:transparent;text-align:left}.ui-cmp-45 .sl-switch:focus-visible{outline-offset:-3px}
.ui-cmp-45 .sl-detail:focus-visible{outline-offset:-2px;border-radius:6px}.ui-cmp-45 .sl-value{font-size:11px;color:var(--sl-muted)}.ui-cmp-45 .sl-detail>span:last-child{font-size:22px;color:var(--sl-muted)}.ui-cmp-45 .sl-settings>p{margin:10px 12px 0;font-size:11px}
@media(prefers-reduced-motion:reduce){.ui-cmp-45,.ui-cmp-45::before,.ui-cmp-45::after,.ui-cmp-45 *,.ui-cmp-45 *::before,.ui-cmp-45 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
