// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function TintedSecondary({ children = '稍后提醒', disabled = false, onClick = undefined, dark = false } = {}) {

  return <div className="ui-btn-52" data-dark={dark}>
    <button type="button" disabled={disabled} onClick={onClick}><svg aria-hidden="true" viewBox="0 0 20 20"><circle cx="10" cy="10" r="6.5"/><path d="M10 6v4l2.5 1.5"/></svg>{children}</button>
    <style>{`/* Neutral defaults are local: override --color-1…6 on this root via inline style
   or a more specific host selector. --site-stage remains owned by the host;
   the transparent root never paints a stage or inherits the site's purple palette. */
.ui-btn-52{--color-1:#fff;--color-2:#f2f2f7;--color-3:#d1d1d6;--color-4:#8e8e93;--color-5:#2c2c2e;--color-6:#1c1c1e;--sl-ink:var(--color-6);--sl-paper:var(--color-1);--sl-soft:var(--color-2);--sl-muted:#636366;--sl-line:color-mix(in srgb,var(--color-4) 28%,transparent);position:relative;display:grid;place-items:center;width:100%;height:100%;min-width:0;min-height:0;padding:20px;box-sizing:border-box;background:transparent;color:var(--sl-ink);font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;isolation:isolate}
.ui-btn-52[data-dark="true"]{--sl-ink:var(--color-1);--sl-paper:var(--color-6);--sl-soft:var(--color-5);--sl-muted:#b5b5ba}
.ui-btn-52 *,.ui-btn-52 *::before,.ui-btn-52 *::after{box-sizing:border-box}
.ui-btn-52 button,.ui-btn-52 input{font:inherit;color:inherit}
.ui-btn-52 button{cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-52 button:disabled,.ui-btn-52 input:disabled{opacity:.4;cursor:not-allowed}
.ui-btn-52 :focus-visible{outline:2px solid var(--sl-ink);outline-offset:4px}
.ui-btn-52 h2,.ui-btn-52 h3,.ui-btn-52 p{margin:0;overflow-wrap:anywhere}
.ui-btn-52 .sl-muted{color:var(--sl-muted);font-size:12px}
.ui-btn-52 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-btn-52 button{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:48px;max-width:100%;padding:12px 22px;border:1px solid var(--sl-line);border-radius:999px;background:color-mix(in srgb,var(--sl-ink) 8%,var(--sl-paper));color:var(--sl-ink);font-weight:600;backdrop-filter:blur(12px);box-shadow:inset 0 1px 0 #ffffff16;transition:transform .3s cubic-bezier(.2,.8,.2,1),background .2s;overflow-wrap:anywhere}
.ui-btn-52 button:hover:enabled{background:color-mix(in srgb,var(--sl-ink) 14%,var(--sl-paper))}
.ui-btn-52 button:active:enabled{transform:scale(.96)}
.ui-btn-52 svg{width:19px;height:19px;flex:none;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
@media(prefers-reduced-motion:reduce){.ui-btn-52,.ui-btn-52::before,.ui-btn-52::after,.ui-btn-52 *,.ui-btn-52 *::before,.ui-btn-52 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
