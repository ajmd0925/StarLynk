// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function CapsulePrimary({ children = '继续前行', disabled = false, onClick = undefined, dark = false } = {}) {

  return <div className="ui-btn-51" data-dark={dark}>
    <button type="button" disabled={disabled} onClick={onClick}>{children}<svg aria-hidden="true" viewBox="0 0 20 20"><path d="m8 5 5 5-5 5"/></svg></button>
    <style>{`/* Neutral defaults are local: override --color-1…6 on this root via inline style
   or a more specific host selector. --site-stage remains owned by the host;
   the transparent root never paints a stage or inherits the site's purple palette. */
.ui-btn-51{--color-1:#fff;--color-2:#f2f2f7;--color-3:#d1d1d6;--color-4:#8e8e93;--color-5:#2c2c2e;--color-6:#1c1c1e;--sl-ink:var(--color-6);--sl-paper:var(--color-1);--sl-soft:var(--color-2);--sl-muted:#636366;--sl-line:color-mix(in srgb,var(--color-4) 28%,transparent);position:relative;display:grid;place-items:center;width:100%;height:100%;min-width:0;min-height:0;padding:20px;box-sizing:border-box;background:transparent;color:var(--sl-ink);font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;isolation:isolate}
.ui-btn-51[data-dark="true"]{--sl-ink:var(--color-1);--sl-paper:var(--color-6);--sl-soft:var(--color-5);--sl-muted:#b5b5ba}
.ui-btn-51 *,.ui-btn-51 *::before,.ui-btn-51 *::after{box-sizing:border-box}
.ui-btn-51 button,.ui-btn-51 input{font:inherit;color:inherit}
.ui-btn-51 button{cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-51 button:disabled,.ui-btn-51 input:disabled{opacity:.4;cursor:not-allowed}
.ui-btn-51 :focus-visible{outline:2px solid var(--sl-ink);outline-offset:4px}
.ui-btn-51 h2,.ui-btn-51 h3,.ui-btn-51 p{margin:0;overflow-wrap:anywhere}
.ui-btn-51 .sl-muted{color:var(--sl-muted);font-size:12px}
.ui-btn-51 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-btn-51 button{display:inline-flex;align-items:center;justify-content:center;gap:18px;min-height:50px;max-width:100%;padding:12px 24px;border:0;border-radius:999px;background:var(--sl-ink);color:var(--sl-paper);font-weight:650;letter-spacing:.01em;box-shadow:0 3px 8px #00000012;transition:transform .32s cubic-bezier(.2,.8,.2,1),box-shadow .2s;overflow-wrap:anywhere}
.ui-btn-51 button:hover:enabled{box-shadow:0 6px 18px #00000022}
.ui-btn-51 button:active:enabled{transform:scale(.96);box-shadow:0 1px 3px #00000012}
.ui-btn-51 svg{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
@media(prefers-reduced-motion:reduce){.ui-btn-51,.ui-btn-51::before,.ui-btn-51::after,.ui-btn-51 *,.ui-btn-51 *::before,.ui-btn-51 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
