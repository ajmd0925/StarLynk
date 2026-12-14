// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState } from 'react';

export default function SystemSwitch({ label = '专注模式', defaultChecked = true, disabled = false, onChange = undefined, dark = false } = {}) {

  const [checked, setChecked] = useState(defaultChecked);
  return <div className="ui-int-46" data-dark={dark}>
    <div className="sl-control"><div><strong>{label}</strong><p className="sl-muted">{checked ? '留一点安静给自己' : '轻触，开启片刻专注'}</p></div>
      <button type="button" role="switch" aria-label={label} aria-checked={checked} disabled={disabled} onClick={() => { setChecked(!checked); onChange?.(!checked); }}><span/></button>
    </div>
    <style>{`/* Neutral defaults are local: override --color-1…6 on this root via inline style
   or a more specific host selector. --site-stage remains owned by the host;
   the transparent root never paints a stage or inherits the site's purple palette. */
.ui-int-46{--color-1:#fff;--color-2:#f2f2f7;--color-3:#d1d1d6;--color-4:#8e8e93;--color-5:#2c2c2e;--color-6:#1c1c1e;--sl-ink:var(--color-6);--sl-paper:var(--color-1);--sl-soft:var(--color-2);--sl-muted:#636366;--sl-line:color-mix(in srgb,var(--color-4) 28%,transparent);position:relative;display:grid;place-items:center;width:100%;height:100%;min-width:0;min-height:0;padding:20px;box-sizing:border-box;background:transparent;color:var(--sl-ink);font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;isolation:isolate}
.ui-int-46[data-dark="true"]{--sl-ink:var(--color-1);--sl-paper:var(--color-6);--sl-soft:var(--color-5);--sl-muted:#b5b5ba}
.ui-int-46 *,.ui-int-46 *::before,.ui-int-46 *::after{box-sizing:border-box}
.ui-int-46 button,.ui-int-46 input{font:inherit;color:inherit}
.ui-int-46 button{cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-int-46 button:disabled,.ui-int-46 input:disabled{opacity:.4;cursor:not-allowed}
.ui-int-46 :focus-visible{outline:2px solid var(--sl-ink);outline-offset:4px}
.ui-int-46 h2,.ui-int-46 h3,.ui-int-46 p{margin:0;overflow-wrap:anywhere}
.ui-int-46 .sl-muted{color:var(--sl-muted);font-size:12px}
.ui-int-46 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-int-46 .sl-control{display:flex;align-items:center;justify-content:space-between;gap:24px;width:min(300px,100%)}
.ui-int-46 .sl-control>div{min-width:0}.ui-int-46 strong{font-size:16px;font-weight:600;overflow-wrap:anywhere}.ui-int-46 p{margin-top:5px}
.ui-int-46 button{position:relative;flex:none;width:55px;height:44px;padding:0;border:0;background:transparent;border-radius:999px}
.ui-int-46 button::before{content:'';position:absolute;inset:5px 0;background:var(--color-3);border-radius:999px;box-shadow:inset 0 1px 2px #00000010;transition:background .2s}
.ui-int-46 button span{position:absolute;left:3px;top:8px;width:28px;height:28px;border-radius:50%;background:var(--color-1);box-shadow:0 2px 5px #0003,0 0 1px #0004;transition:transform .4s cubic-bezier(.22,1.4,.4,1)}
.ui-int-46 button[aria-checked="true"]::before{background:var(--sl-ink)}
.ui-int-46 button[aria-checked="true"] span{transform:translateX(21px)}
.ui-int-46[data-dark="true"] button[aria-checked="true"] span{background:var(--color-6)}
.ui-int-46[data-dark="true"] button[aria-checked="false"]::before{background:var(--color-5)}
@media(prefers-reduced-motion:reduce){.ui-int-46,.ui-int-46::before,.ui-int-46::after,.ui-int-46 *,.ui-int-46 *::before,.ui-int-46 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
