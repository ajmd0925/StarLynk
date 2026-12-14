// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useCallback, useLayoutEffect, useRef, useState } from 'react';

export default function CollapsingLargeTitle({ title = '今日灵感', subtitle = '给想法一点生长的空间', dark = false } = {}) {

  const [progress, setProgress] = useState(0);
  const scrollRef = useRef(null);
  const syncProgress = useCallback(node => {
    if (!node) return;
    const next = Math.min(1, Math.max(0, node.scrollTop / 52));
    setProgress(current => current === next ? current : next);
  }, []);
  useLayoutEffect(() => {
    const node = scrollRef.current;
    if (!node) return;
    // Synchronize direct scrollTop writes as well as native scroll events.
    // Scope the accessor to this element and restore it during cleanup.
    let prototype = Object.getPrototypeOf(node);
    while (prototype && !Object.getOwnPropertyDescriptor(prototype, 'scrollTop')) {
      prototype = Object.getPrototypeOf(prototype);
    }
    const nativeScrollTop = prototype && Object.getOwnPropertyDescriptor(prototype, 'scrollTop');
    if (!nativeScrollTop?.get || !nativeScrollTop?.set) return;
    const ownScrollTop = Object.getOwnPropertyDescriptor(node, 'scrollTop');
    Object.defineProperty(node, 'scrollTop', {
      configurable: true,
      enumerable: nativeScrollTop.enumerable,
      get() { return nativeScrollTop.get.call(this); },
      set(value) {
        nativeScrollTop.set.call(this, value);
        syncProgress(this);
      },
    });
    return () => {
      if (ownScrollTop) Object.defineProperty(node, 'scrollTop', ownScrollTop);
      else delete node.scrollTop;
    };
  }, [syncProgress]);
  const collapsed = progress >= 1;
  const lines = ['窗边的第一束光', '一段刚好的留白', '把喜欢的颜色记下来', '让想法轻轻落地', '收好今天的小发现', '明天还有新的可能', '慢下来，看见更多', '这一页，留给自己'];
  return <div className="ui-txt-49" data-dark={dark}>
    <section ref={scrollRef} className="sl-scroll" tabIndex={0} role="region" aria-label="滚动阅读列表，体验大标题收合" data-collapsed={collapsed} style={{ '--sl-progress': progress }} onScroll={event => syncProgress(event.currentTarget)}>
      <div className="sl-navbar"><span className="sl-nav-mark" aria-hidden="true">‹</span><span className="sl-small-title" aria-hidden="true">{title}</span><span className="sl-nav-mark" aria-hidden="true">···</span></div>
      <header className="sl-large-title"><h2>{title}</h2><p>{subtitle}</p></header>
      <ol>{lines.map((line, index) => <li key={line}><span className="sl-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><span>{line}</span><span className="sl-dot" aria-hidden="true"/></li>)}</ol><p className="sl-footnote">向下滚动，标题轻轻收起</p>
    </section>
    <style>{`/* Neutral defaults are local: override --color-1…6 on this root via inline style
   or a more specific host selector. --site-stage remains owned by the host;
   the transparent root never paints a stage or inherits the site's purple palette. */
.ui-txt-49{--color-1:#fff;--color-2:#f2f2f7;--color-3:#d1d1d6;--color-4:#8e8e93;--color-5:#2c2c2e;--color-6:#1c1c1e;--sl-ink:var(--color-6);--sl-paper:var(--color-1);--sl-soft:var(--color-2);--sl-muted:#636366;--sl-line:color-mix(in srgb,var(--color-4) 28%,transparent);position:relative;display:grid;place-items:center;width:100%;height:100%;min-width:0;min-height:0;padding:20px;box-sizing:border-box;background:transparent;color:var(--sl-ink);font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;isolation:isolate}
.ui-txt-49[data-dark="true"]{--sl-ink:var(--color-1);--sl-paper:var(--color-6);--sl-soft:var(--color-5);--sl-muted:#b5b5ba}
.ui-txt-49 *,.ui-txt-49 *::before,.ui-txt-49 *::after{box-sizing:border-box}
.ui-txt-49 button,.ui-txt-49 input{font:inherit;color:inherit}
.ui-txt-49 button{cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-txt-49 button:disabled,.ui-txt-49 input:disabled{opacity:.4;cursor:not-allowed}
.ui-txt-49 :focus-visible{outline:2px solid var(--sl-ink);outline-offset:4px}
.ui-txt-49 h2,.ui-txt-49 h3,.ui-txt-49 p{margin:0;overflow-wrap:anywhere}
.ui-txt-49 .sl-muted{color:var(--sl-muted);font-size:12px}
.ui-txt-49 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-txt-49 .sl-scroll{position:relative;width:min(320px,100%);height:224px;max-height:100%;min-height:0;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;scrollbar-width:thin;scrollbar-color:var(--sl-line) transparent;border:1px solid var(--sl-line);border-radius:25px;background:var(--sl-soft);isolation:isolate}.ui-txt-49 .sl-scroll:focus-visible{outline-offset:3px}
.ui-txt-49 .sl-navbar{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:40px;padding:0 18px;background:color-mix(in srgb,var(--sl-soft) 88%,transparent);backdrop-filter:blur(16px);border-bottom:1px solid transparent}.ui-txt-49 [data-collapsed="true"] .sl-navbar{border-bottom-color:var(--sl-line)}.ui-txt-49 .sl-small-title{min-width:0;font-size:13px;font-weight:650;text-overflow:ellipsis;white-space:nowrap;overflow:hidden;opacity:var(--sl-progress)}.ui-txt-49 .sl-nav-mark{font-size:23px;line-height:1;color:var(--sl-muted)}.ui-txt-49 .sl-large-title{padding:4px 20px 17px;opacity:calc(1 - var(--sl-progress));transform:scale(calc(1 - var(--sl-progress)*.06));transform-origin:20px top}.ui-txt-49 h2{font-size:30px;font-weight:750;letter-spacing:-.055em;line-height:1.25}.ui-txt-49 header p{margin-top:5px;font-size:11px;color:var(--sl-muted)}
.ui-txt-49 ol{padding:0;margin:0 12px;list-style:none;border-radius:16px;background:var(--sl-paper);overflow:hidden}.ui-txt-49 li{position:relative;display:flex;align-items:center;gap:11px;min-height:49px;padding:10px 13px;font-size:12px}.ui-txt-49 li+li::before{content:'';position:absolute;top:0;left:43px;right:0;height:1px;background:var(--sl-line);transform:scaleY(.5)}.ui-txt-49 .sl-index{font-size:10px;font-variant-numeric:tabular-nums;color:var(--sl-muted)}.ui-txt-49 li>span:nth-child(2){flex:1;min-width:0;overflow-wrap:anywhere}.ui-txt-49 .sl-dot{width:5px;height:5px;border-radius:50%;background:var(--color-3);flex:none}.ui-txt-49 .sl-footnote{font-size:10px;color:var(--sl-muted);padding:15px;text-align:center}
@media(prefers-reduced-motion:reduce){.ui-txt-49 .sl-large-title{transform:none;opacity:1}.ui-txt-49 .sl-small-title{opacity:0}.ui-txt-49 [data-collapsed="true"] .sl-small-title{opacity:1}.ui-txt-49 [data-collapsed="true"] .sl-large-title{opacity:0}}
@media(prefers-reduced-motion:reduce){.ui-txt-49,.ui-txt-49::before,.ui-txt-49::after,.ui-txt-49 *,.ui-txt-49 *::before,.ui-txt-49 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
