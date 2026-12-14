// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState, useId } from 'react';

export default function ThinTrackSlider({ label = '屏幕亮度', defaultValue = 64, disabled = false, dark = false } = {}) {

  const [value, setValue] = useState(Math.min(100, Math.max(0, Number(defaultValue) || 0)));
  const id = useId();
  return <div className="ui-int-48" data-dark={dark}>
    <div className="sl-demo"><div className="sl-heading"><label htmlFor={id}>{label}</label><output htmlFor={id}>{Math.round(value)}%</output></div>
      <div className="sl-range-row"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg><input id={id} type="range" min="0" max="100" step="1" value={value} disabled={disabled} style={{ '--sl-fill': value + '%' }} onChange={event => setValue(Number(event.target.value))}/><svg className="sl-bright" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></svg></div>
      <p className="sl-muted">滑动，找到舒服的明暗</p>
    </div>
    <style>{`/* Neutral defaults are local: override --color-1…6 on this root via inline style
   or a more specific host selector. --site-stage remains owned by the host;
   the transparent root never paints a stage or inherits the site's purple palette. */
.ui-int-48{--color-1:#fff;--color-2:#f2f2f7;--color-3:#d1d1d6;--color-4:#8e8e93;--color-5:#2c2c2e;--color-6:#1c1c1e;--sl-ink:var(--color-6);--sl-paper:var(--color-1);--sl-soft:var(--color-2);--sl-muted:#636366;--sl-line:color-mix(in srgb,var(--color-4) 28%,transparent);position:relative;display:grid;place-items:center;width:100%;height:100%;min-width:0;min-height:0;padding:20px;box-sizing:border-box;background:transparent;color:var(--sl-ink);font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;isolation:isolate}
.ui-int-48[data-dark="true"]{--sl-ink:var(--color-1);--sl-paper:var(--color-6);--sl-soft:var(--color-5);--sl-muted:#b5b5ba}
.ui-int-48 *,.ui-int-48 *::before,.ui-int-48 *::after{box-sizing:border-box}
.ui-int-48 button,.ui-int-48 input{font:inherit;color:inherit}
.ui-int-48 button{cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-int-48 button:disabled,.ui-int-48 input:disabled{opacity:.4;cursor:not-allowed}
.ui-int-48 :focus-visible{outline:2px solid var(--sl-ink);outline-offset:4px}
.ui-int-48 h2,.ui-int-48 h3,.ui-int-48 p{margin:0;overflow-wrap:anywhere}
.ui-int-48 .sl-muted{color:var(--sl-muted);font-size:12px}
.ui-int-48 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-int-48 .sl-demo{width:min(300px,100%)}.ui-int-48 .sl-heading{display:flex;justify-content:space-between;gap:12px;margin-bottom:12px}.ui-int-48 label{font-weight:600;overflow-wrap:anywhere}.ui-int-48 output{font-variant-numeric:tabular-nums;color:var(--sl-muted)}
.ui-int-48 .sl-range-row{display:flex;align-items:center;gap:13px}.ui-int-48 svg{flex:none;width:18px;height:18px;fill:none;stroke:var(--sl-muted);stroke-width:1.6;stroke-linecap:round}.ui-int-48 .sl-bright{width:24px;height:24px}
.ui-int-48 input{appearance:none;-webkit-appearance:none;flex:1;min-width:0;width:100%;height:44px;margin:0;background:transparent;cursor:pointer;touch-action:pan-y;border-radius:8px}
.ui-int-48 input::-webkit-slider-runnable-track{height:4px;border-radius:99px;background:linear-gradient(to right,var(--sl-ink) var(--sl-fill),var(--sl-line) var(--sl-fill))}
.ui-int-48 input::-webkit-slider-thumb{appearance:none;width:26px;height:26px;margin-top:-11px;border:1px solid #0000000d;border-radius:50%;background:var(--color-1);box-shadow:0 2px 5px #0003}
.ui-int-48 input::-moz-range-track{height:4px;border-radius:99px;background:var(--sl-line)}.ui-int-48 input::-moz-range-progress{height:4px;border-radius:99px;background:var(--sl-ink)}.ui-int-48 input::-moz-range-thumb{width:26px;height:26px;border:1px solid #0000000d;border-radius:50%;background:var(--color-1);box-shadow:0 2px 5px #0003}
.ui-int-48 .sl-demo>p{margin-top:10px}
@media(prefers-reduced-motion:reduce){.ui-int-48,.ui-int-48::before,.ui-int-48::after,.ui-int-48 *,.ui-int-48 *::before,.ui-int-48 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
