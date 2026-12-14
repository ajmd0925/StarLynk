// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function SpokeActivityIndicator({ label = '正在载入', speed = 1, paused = false, dark = false } = {}) {

  const motionSpeed = Number.isFinite(speed) ? Math.min(4, Math.max(.1, speed)) : 1;
  return <div className="ui-load-46" data-dark={dark} data-paused={paused} style={{ '--sl-speed': motionSpeed }}>
    <div className="sl-demo" role="status"><div className="sl-spinner" aria-hidden="true">{Array.from({ length: 12 }, (_, index) => <i key={index} style={{ '--sl-i': index, opacity: (index + 1) / 12 }}/>)}</div><div><strong>{label}</strong><p>{paused ? '已暂停 · 稍候继续' : '让好内容，再靠近一点'}</p></div></div>
    <style>{`/* Neutral defaults are local: override --color-1…6 on this root via inline style
   or a more specific host selector. --site-stage remains owned by the host;
   the transparent root never paints a stage or inherits the site's purple palette. */
.ui-load-46{--color-1:#fff;--color-2:#f2f2f7;--color-3:#d1d1d6;--color-4:#8e8e93;--color-5:#2c2c2e;--color-6:#1c1c1e;--sl-ink:var(--color-6);--sl-paper:var(--color-1);--sl-soft:var(--color-2);--sl-muted:#636366;--sl-line:color-mix(in srgb,var(--color-4) 28%,transparent);position:relative;display:grid;place-items:center;width:100%;height:100%;min-width:0;min-height:0;padding:20px;box-sizing:border-box;background:transparent;color:var(--sl-ink);font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;isolation:isolate}
.ui-load-46[data-dark="true"]{--sl-ink:var(--color-1);--sl-paper:var(--color-6);--sl-soft:var(--color-5);--sl-muted:#b5b5ba}
.ui-load-46 *,.ui-load-46 *::before,.ui-load-46 *::after{box-sizing:border-box}
.ui-load-46 button,.ui-load-46 input{font:inherit;color:inherit}
.ui-load-46 button{cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-load-46 button:disabled,.ui-load-46 input:disabled{opacity:.4;cursor:not-allowed}
.ui-load-46 :focus-visible{outline:2px solid var(--sl-ink);outline-offset:4px}
.ui-load-46 h2,.ui-load-46 h3,.ui-load-46 p{margin:0;overflow-wrap:anywhere}
.ui-load-46 .sl-muted{color:var(--sl-muted);font-size:12px}
.ui-load-46 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-load-46 .sl-demo{display:grid;justify-items:center;gap:19px;text-align:center;max-width:100%}.ui-load-46 .sl-spinner{position:relative;width:44px;height:44px}.ui-load-46 .sl-spinner i{position:absolute;top:17px;left:20px;display:block;width:4px;height:10px;border-radius:99px;background:var(--sl-ink);transform:rotate(calc(var(--sl-i)*30deg)) translateY(-15px);animation:sl-load-46-spoke calc(1s / var(--sl-speed)) linear infinite;animation-delay:calc((var(--sl-i) - 12)*1s / (12*var(--sl-speed)))}.ui-load-46 strong{font-size:13px;font-weight:600;overflow-wrap:anywhere}.ui-load-46 p{font-size:11px;color:var(--sl-muted);margin-top:5px}.ui-load-46[data-paused="true"] .sl-spinner i{animation:none!important}
@keyframes sl-load-46-spoke{0%{opacity:1}100%{opacity:.1}}
@media(prefers-reduced-motion:reduce){.ui-load-46,.ui-load-46::before,.ui-load-46::after,.ui-load-46 *,.ui-load-46 *::before,.ui-load-46 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
