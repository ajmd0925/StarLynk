// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useId, useState } from 'react';
export default function NoteUnfurl({ hint = '把今天的好点子，留给明天。', children = '展开小提示', onClick = undefined, disabled = false, dark = false } = {}) {
  const [expanded, setExpanded] = useState(false);
  const hintId = useId();
  function toggle(event) { setExpanded(value => !value); onClick?.(event); }
  return <div className="ui-btn-46 grid place-items-center" style={{ '--sl-ink': dark ? '#fff5ff' : '#30203f', '--sl-paper': dark ? 'color-mix(in srgb,var(--color-6,#430FC9) 28%,#292033)' : 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,white)' }}>
    <button type="button" disabled={disabled} aria-expanded={expanded} aria-controls={hintId} onClick={toggle}>
      <span className="sl-note-title"><span>{children}</span><span className="sl-chevron" aria-hidden="true">⌄</span></span><span className="sl-note-grid"><span id={hintId} hidden={!expanded}>{hint}</span></span>
    </button>
    
    <style>{`
.ui-btn-46 {--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-4,#A54BF8);--sl-deep:color-mix(in srgb,var(--color-6,#430FC9) 45%,#21122f);display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:24px;box-sizing:border-box;font-family:ui-sans-serif,system-ui,sans-serif;color:var(--sl-ink)}
.ui-btn-46 *,.ui-btn-46 *::before,.ui-btn-46 *::after{box-sizing:border-box}
.ui-btn-46 button{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;min-height:48px;padding:0 24px;border:1px solid transparent;border-radius:12px;background:var(--sl-paper);color:var(--sl-ink);font:inherit;font-size:14px;font-weight:600;line-height:1.5;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-btn-46 button:disabled{opacity:.45;cursor:not-allowed}
.ui-btn-46 button:focus-visible{outline:2px solid var(--sl-accent);outline-offset:5px}
.ui-btn-46 svg{flex-shrink:0;overflow:visible}
.ui-btn-46 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.ui-btn-46 button{display:block;text-align:left;min-width:218px;padding:14px 20px;border-left:3px solid var(--sl-accent);border-radius:2px 10px 10px 2px;box-shadow:0 4px 16px #21122f0c}
.ui-btn-46 .sl-note-title{display:flex;justify-content:space-between;align-items:center;gap:25px}
.ui-btn-46 .sl-chevron{font-size:19px;color:var(--sl-accent);transition:transform .3s}
.ui-btn-46 .sl-note-grid{display:grid;grid-template-rows:0fr}
.ui-btn-46 .sl-note-grid>span{overflow:hidden;min-height:0;font-size:10px;font-weight:400;line-height:1.8;opacity:.7}
.ui-btn-46 button[aria-expanded=true] .sl-note-grid{grid-template-rows:1fr;margin-top:9px}
.ui-btn-46 button[aria-expanded=true] .sl-chevron{transform:rotate(180deg)}

.ui-btn-46 .sl-note-grid>span{font-size:12px;line-height:1.65;opacity:.85} .ui-btn-46 .sl-chevron{flex:none}
.ui-btn-46 button{overflow-wrap:anywhere} .ui-btn-46 button>span:not([aria-hidden]):not(.sl-sr):not(.sr){min-width:0}
@media(prefers-reduced-motion:reduce){
  .ui-btn-46,.ui-btn-46::before,.ui-btn-46::after,.ui-btn-46 *,.ui-btn-46 *::before,.ui-btn-46 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .ui-btn-46 [data-motion]{transform:none!important}
}
@media(prefers-reduced-motion:reduce){.ui-btn-46,.ui-btn-46::before,.ui-btn-46::after,.ui-btn-46 *,.ui-btn-46 *::before,.ui-btn-46 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
