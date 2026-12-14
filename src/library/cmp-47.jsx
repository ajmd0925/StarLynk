// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState, useRef, useId } from 'react';

export default function BottomTabBar({ first = '今天', second = '收藏', third = '我的', defaultIndex = 0, dark = false } = {}) {

  const labels = [first, second, third];
  const [selected, setSelected] = useState(Math.min(2, Math.max(0, Math.round(Number(defaultIndex) || 0))));
  const refs = useRef([]), id = useId();
  const notes = ['给今天留一点空白，让新的念头发生。', '喜欢的片刻，都在这里好好收着。', '慢慢积累，也是一种向前的方式。'];
  const icons = ['M4 5h16v15H4z M8 3v4m8-4v4M4 10h16m-11 4h6', 'M6 4h12v17l-6-4-6 4z', 'M8 8a4 4 0 1 0 8 0a4 4 0 1 0-8 0M4 21v-2a8 6 0 0 1 16 0v2'];
  function move(event, index) {
    const keys = { ArrowRight: (index + 1) % 3, ArrowLeft: (index + 2) % 3, Home: 0, End: 2 };
    if (keys[event.key] === undefined) return;
    event.preventDefault(); setSelected(keys[event.key]); refs.current[keys[event.key]]?.focus();
  }
  return <div className="ui-cmp-47" data-dark={dark}>
    <div className="sl-demo">{labels.map((label, index) => <section className="sl-panel" role="tabpanel" id={id + '-panel-' + index} aria-labelledby={id + '-tab-' + index} tabIndex={0} hidden={selected !== index} key={index}><span className="sl-kicker">每一页，都是新的开始</span><h3>{label}</h3><p>{notes[index]}</p><div className="sl-lines" aria-hidden="true"><i/><i/></div></section>)}
      <div className="sl-tabs" role="tablist" aria-label="底部标签栏">{labels.map((label, index) => <button type="button" role="tab" id={id + '-tab-' + index} aria-selected={selected === index} aria-controls={id + '-panel-' + index} tabIndex={selected === index ? 0 : -1} key={index} ref={node => { refs.current[index] = node; }} onClick={() => setSelected(index)} onKeyDown={event => move(event, index)}><span className="sl-tab-icon"><svg aria-hidden="true" viewBox="0 0 24 24"><path d={icons[index]}/></svg></span><span>{label}</span></button>)}</div><div className="sl-home" aria-hidden="true"/>
    </div>
    <style>{`/* Neutral defaults are local: override --color-1…6 on this root via inline style
   or a more specific host selector. --site-stage remains owned by the host;
   the transparent root never paints a stage or inherits the site's purple palette. */
.ui-cmp-47{--color-1:#fff;--color-2:#f2f2f7;--color-3:#d1d1d6;--color-4:#8e8e93;--color-5:#2c2c2e;--color-6:#1c1c1e;--sl-ink:var(--color-6);--sl-paper:var(--color-1);--sl-soft:var(--color-2);--sl-muted:#636366;--sl-line:color-mix(in srgb,var(--color-4) 28%,transparent);position:relative;display:grid;place-items:center;width:100%;height:100%;min-width:0;min-height:0;padding:20px;box-sizing:border-box;background:transparent;color:var(--sl-ink);font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;isolation:isolate}
.ui-cmp-47[data-dark="true"]{--sl-ink:var(--color-1);--sl-paper:var(--color-6);--sl-soft:var(--color-5);--sl-muted:#b5b5ba}
.ui-cmp-47 *,.ui-cmp-47 *::before,.ui-cmp-47 *::after{box-sizing:border-box}
.ui-cmp-47 button,.ui-cmp-47 input{font:inherit;color:inherit}
.ui-cmp-47 button{cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-cmp-47 button:disabled,.ui-cmp-47 input:disabled{opacity:.4;cursor:not-allowed}
.ui-cmp-47 :focus-visible{outline:2px solid var(--sl-ink);outline-offset:4px}
.ui-cmp-47 h2,.ui-cmp-47 h3,.ui-cmp-47 p{margin:0;overflow-wrap:anywhere}
.ui-cmp-47 .sl-muted{color:var(--sl-muted);font-size:12px}
.ui-cmp-47 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-cmp-47 .sl-demo{width:min(310px,100%);border:1px solid var(--sl-line);border-radius:26px;overflow:hidden;background:var(--sl-paper);box-shadow:0 8px 24px #0000000a}.ui-cmp-47 .sl-panel{min-height:140px;padding:17px 22px 12px;animation:sl-cmp-47-fade .2s ease-out}.ui-cmp-47 .sl-kicker{font-size:10px;color:var(--sl-muted);letter-spacing:.06em}.ui-cmp-47 h3{font-size:24px;font-weight:700;letter-spacing:-.04em;margin:3px 0 5px}.ui-cmp-47 .sl-panel p{font-size:12px;color:var(--sl-muted);max-width:240px}.ui-cmp-47 .sl-lines{display:grid;gap:6px;margin-top:12px}.ui-cmp-47 .sl-lines i{display:block;width:85%;height:4px;border-radius:99px;background:var(--sl-soft)}.ui-cmp-47 .sl-lines i:last-child{width:55%}
.ui-cmp-47 .sl-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:5px 8px 0;border-top:1px solid var(--sl-line);background:color-mix(in srgb,var(--sl-soft) 65%,transparent);backdrop-filter:blur(16px)}.ui-cmp-47 .sl-tabs button{display:grid;justify-items:center;gap:1px;min-width:0;min-height:52px;padding:3px 4px;border:0;border-radius:12px;background:transparent;color:var(--sl-muted);font-size:10px;overflow-wrap:anywhere}.ui-cmp-47 .sl-tabs button[aria-selected="true"]{color:var(--sl-ink);font-weight:650}.ui-cmp-47 .sl-tab-icon{display:grid;place-items:center;width:44px;height:28px;border-radius:99px;transition:background .2s,transform .3s cubic-bezier(.22,1.3,.4,1)}.ui-cmp-47 [aria-selected="true"] .sl-tab-icon{background:var(--sl-line)}.ui-cmp-47 button:active .sl-tab-icon{transform:scale(.9)}.ui-cmp-47 svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}.ui-cmp-47 .sl-home{width:80px;height:4px;margin:6px auto 8px;border-radius:99px;background:var(--sl-ink);opacity:.75}.ui-cmp-47 .sl-tabs button:focus-visible{outline-offset:-2px}.ui-cmp-47 .sl-panel:focus-visible{outline-offset:-5px;border-radius:24px}
@keyframes sl-cmp-47-fade{from{opacity:.4}to{opacity:1}}
@media(prefers-reduced-motion:reduce){.ui-cmp-47,.ui-cmp-47::before,.ui-cmp-47::after,.ui-cmp-47 *,.ui-cmp-47 *::before,.ui-cmp-47 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
