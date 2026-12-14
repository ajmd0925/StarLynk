// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState } from 'react';

export default function InsetStepper({ label = '同行人数', defaultValue = 2, min = 1, max = 8, dark = false } = {}) {

  const low = Number.isFinite(min) ? min : 1;
  const high = Math.max(low, Number.isFinite(max) ? max : 8);
  const clamp = n => Math.min(high, Math.max(low, Number(n) || 0));
  const [value, setValue] = useState(() => clamp(defaultValue));
  const count = clamp(value);
  return <div className="ui-int-49" data-dark={dark}>
    <div className="sl-demo"><div className="sl-copy"><span>{label}</span><output aria-live="polite">{count}<small> 位</small></output></div>
      <div className="sl-stepper" role="group" aria-label={label}><button type="button" aria-label="减少人数" disabled={count <= low} onClick={() => setValue(clamp(count - 1))}>−</button><span aria-hidden="true"/><button type="button" aria-label="增加人数" disabled={count >= high} onClick={() => setValue(clamp(count + 1))}>+</button></div>
    </div>
    <style>{`/* Neutral defaults are local: override --color-1…6 on this root via inline style
   or a more specific host selector. --site-stage remains owned by the host;
   the transparent root never paints a stage or inherits the site's purple palette. */
.ui-int-49{--color-1:#fff;--color-2:#f2f2f7;--color-3:#d1d1d6;--color-4:#8e8e93;--color-5:#2c2c2e;--color-6:#1c1c1e;--sl-ink:var(--color-6);--sl-paper:var(--color-1);--sl-soft:var(--color-2);--sl-muted:#636366;--sl-line:color-mix(in srgb,var(--color-4) 28%,transparent);position:relative;display:grid;place-items:center;width:100%;height:100%;min-width:0;min-height:0;padding:20px;box-sizing:border-box;background:transparent;color:var(--sl-ink);font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;isolation:isolate}
.ui-int-49[data-dark="true"]{--sl-ink:var(--color-1);--sl-paper:var(--color-6);--sl-soft:var(--color-5);--sl-muted:#b5b5ba}
.ui-int-49 *,.ui-int-49 *::before,.ui-int-49 *::after{box-sizing:border-box}
.ui-int-49 button,.ui-int-49 input{font:inherit;color:inherit}
.ui-int-49 button{cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-int-49 button:disabled,.ui-int-49 input:disabled{opacity:.4;cursor:not-allowed}
.ui-int-49 :focus-visible{outline:2px solid var(--sl-ink);outline-offset:4px}
.ui-int-49 h2,.ui-int-49 h3,.ui-int-49 p{margin:0;overflow-wrap:anywhere}
.ui-int-49 .sl-muted{color:var(--sl-muted);font-size:12px}
.ui-int-49 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-int-49 .sl-demo{display:flex;align-items:center;justify-content:space-between;gap:20px;width:min(300px,100%)}.ui-int-49 .sl-copy{display:grid;gap:5px;min-width:0}.ui-int-49 .sl-copy>span{font-size:12px;color:var(--sl-muted);overflow-wrap:anywhere}.ui-int-49 output{font-size:32px;font-weight:600;letter-spacing:-.04em;line-height:1.2;font-variant-numeric:tabular-nums}.ui-int-49 small{font-size:12px;font-weight:400;letter-spacing:0;color:var(--sl-muted)}
.ui-int-49 .sl-stepper{display:flex;align-items:center;flex:none;padding:0 3px;background:var(--sl-soft);border:1px solid var(--sl-line);border-radius:12px}.ui-int-49 button{width:48px;min-height:44px;padding:0;border:0;border-radius:9px;background:transparent;font-size:24px;font-weight:400;line-height:1;transition:background .15s,transform .2s}.ui-int-49 button:active:enabled{transform:scale(.9);background:var(--sl-line)}.ui-int-49 .sl-stepper>span{height:19px;width:1px;background:var(--sl-line)}
@media(prefers-reduced-motion:reduce){.ui-int-49,.ui-int-49::before,.ui-int-49::after,.ui-int-49 *,.ui-int-49 *::before,.ui-int-49 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
