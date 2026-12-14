// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState, useRef } from 'react';

export default function InsetSegments({ label = '浏览范围', first = '日', second = '周', third = '月', defaultIndex = 1, dark = false } = {}) {

  const labels = [first, second, third];
  const initial = Math.min(2, Math.max(0, Math.round(Number(defaultIndex) || 0)));
  const [selected, setSelected] = useState(initial);
  const refs = useRef([]);
  function move(event, index) {
    const keys = { ArrowRight: (index + 1) % 3, ArrowDown: (index + 1) % 3, ArrowLeft: (index + 2) % 3, ArrowUp: (index + 2) % 3, Home: 0, End: 2 };
    if (keys[event.key] === undefined) return;
    event.preventDefault(); setSelected(keys[event.key]); refs.current[keys[event.key]]?.focus();
  }
  return <div className="ui-int-47" data-dark={dark}>
    <div className="sl-demo"><p className="sl-muted">{label}</p><div className="sl-segments" role="radiogroup" aria-label={label} style={{ '--sl-index': selected }}>
      <span className="sl-pill" aria-hidden="true"/>{labels.map((text, index) => <button type="button" role="radio" aria-checked={selected === index} tabIndex={selected === index ? 0 : -1} ref={node => { refs.current[index] = node; }} key={index} onClick={() => setSelected(index)} onKeyDown={event => move(event, index)}>{text}</button>)}
    </div><p className="sl-caption" role="status">{labels[selected]}视图 · 把节奏交还给自己</p></div>
    <style>{`/* Neutral defaults are local: override --color-1…6 on this root via inline style
   or a more specific host selector. --site-stage remains owned by the host;
   the transparent root never paints a stage or inherits the site's purple palette. */
.ui-int-47{--color-1:#fff;--color-2:#f2f2f7;--color-3:#d1d1d6;--color-4:#8e8e93;--color-5:#2c2c2e;--color-6:#1c1c1e;--sl-ink:var(--color-6);--sl-paper:var(--color-1);--sl-soft:var(--color-2);--sl-muted:#636366;--sl-line:color-mix(in srgb,var(--color-4) 28%,transparent);position:relative;display:grid;place-items:center;width:100%;height:100%;min-width:0;min-height:0;padding:20px;box-sizing:border-box;background:transparent;color:var(--sl-ink);font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;isolation:isolate}
.ui-int-47[data-dark="true"]{--sl-ink:var(--color-1);--sl-paper:var(--color-6);--sl-soft:var(--color-5);--sl-muted:#b5b5ba}
.ui-int-47 *,.ui-int-47 *::before,.ui-int-47 *::after{box-sizing:border-box}
.ui-int-47 button,.ui-int-47 input{font:inherit;color:inherit}
.ui-int-47 button{cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-int-47 button:disabled,.ui-int-47 input:disabled{opacity:.4;cursor:not-allowed}
.ui-int-47 :focus-visible{outline:2px solid var(--sl-ink);outline-offset:4px}
.ui-int-47 h2,.ui-int-47 h3,.ui-int-47 p{margin:0;overflow-wrap:anywhere}
.ui-int-47 .sl-muted{color:var(--sl-muted);font-size:12px}
.ui-int-47 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-int-47 .sl-demo{width:min(290px,100%)}.ui-int-47 .sl-demo>p:first-child{margin-bottom:12px}
.ui-int-47 .sl-segments{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:3px;border-radius:13px;background:var(--sl-soft);border:1px solid var(--sl-line)}
.ui-int-47 .sl-pill{position:absolute;left:3px;top:3px;bottom:3px;width:calc((100% - 6px)/3);border-radius:10px;background:var(--sl-paper);box-shadow:0 2px 5px #0002,0 0 1px #0002;transform:translateX(calc(var(--sl-index)*100%));transition:transform .35s cubic-bezier(.22,1.15,.35,1)}
.ui-int-47 button{position:relative;min-width:0;min-height:40px;padding:6px;border:0;border-radius:10px;background:transparent;overflow-wrap:anywhere;font-size:13px;font-weight:500}
.ui-int-47 button[aria-checked="true"]{font-weight:650}.ui-int-47 button:focus-visible{outline-offset:-3px}
.ui-int-47 .sl-caption{margin-top:14px;text-align:center;font-size:12px;color:var(--sl-muted)}
@media(prefers-reduced-motion:reduce){.ui-int-47,.ui-int-47::before,.ui-int-47::after,.ui-int-47 *,.ui-int-47 *::before,.ui-int-47 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
