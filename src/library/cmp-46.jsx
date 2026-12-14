// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useState, useRef, useEffect, useId } from 'react';

export default function LocalActionSheet({ title = '留住这一刻', message = '选择这份灵感的去向', defaultOpen = true, dark = false } = {}) {

  const [open, setOpen] = useState(defaultOpen);
  const [result, setResult] = useState('灵感已准备好');
  const trigger = useRef(null), first = useRef(null), requestedFocus = useRef(false);
  const id = useId();
  useEffect(() => { if (open && requestedFocus.current) { first.current?.focus(); requestedFocus.current = false; } }, [open]);
  function close(text) { setResult(text); setOpen(false); trigger.current?.focus(); }
  return <div className="ui-cmp-46" data-dark={dark}>
    <div className="sl-demo"><div className="sl-underlay"><span className="sl-mark" aria-hidden="true">＋</span><p role="status">{result}</p><button type="button" className="sl-trigger" ref={trigger} aria-haspopup="dialog" aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => { requestedFocus.current = true; setOpen(true); }}>选择操作</button></div>
      {open && <div className="sl-layer"><button className="sl-scrim" type="button" aria-label="关闭操作表" tabIndex={-1} onClick={() => close('已取消操作')}/><section className="sl-sheet" id={id} role="dialog" aria-label={title} aria-describedby={id + '-message'} onKeyDown={event => { if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); close('已取消操作'); } }}><div className="sl-actions"><header><h3>{title}</h3><p id={id + '-message'}>{message}</p></header><button type="button" ref={first} onClick={() => close('已存入本地收藏')}>存入收藏<span aria-hidden="true">＋</span></button><button type="button" onClick={() => close('已生成分享草稿')}>生成分享草稿<span aria-hidden="true">↗</span></button></div><button type="button" className="sl-cancel" onClick={() => close('已取消操作')}>取消</button></section></div>}
    </div>
    <style>{`/* Neutral defaults are local: override --color-1…6 on this root via inline style
   or a more specific host selector. --site-stage remains owned by the host;
   the transparent root never paints a stage or inherits the site's purple palette. */
.ui-cmp-46{--color-1:#fff;--color-2:#f2f2f7;--color-3:#d1d1d6;--color-4:#8e8e93;--color-5:#2c2c2e;--color-6:#1c1c1e;--sl-ink:var(--color-6);--sl-paper:var(--color-1);--sl-soft:var(--color-2);--sl-muted:#636366;--sl-line:color-mix(in srgb,var(--color-4) 28%,transparent);position:relative;display:grid;place-items:center;width:100%;height:100%;min-width:0;min-height:0;padding:20px;box-sizing:border-box;background:transparent;color:var(--sl-ink);font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;isolation:isolate}
.ui-cmp-46[data-dark="true"]{--sl-ink:var(--color-1);--sl-paper:var(--color-6);--sl-soft:var(--color-5);--sl-muted:#b5b5ba}
.ui-cmp-46 *,.ui-cmp-46 *::before,.ui-cmp-46 *::after{box-sizing:border-box}
.ui-cmp-46 button,.ui-cmp-46 input{font:inherit;color:inherit}
.ui-cmp-46 button{cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ui-cmp-46 button:disabled,.ui-cmp-46 input:disabled{opacity:.4;cursor:not-allowed}
.ui-cmp-46 :focus-visible{outline:2px solid var(--sl-ink);outline-offset:4px}
.ui-cmp-46 h2,.ui-cmp-46 h3,.ui-cmp-46 p{margin:0;overflow-wrap:anywhere}
.ui-cmp-46 .sl-muted{color:var(--sl-muted);font-size:12px}
.ui-cmp-46 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-cmp-46 .sl-demo{position:relative;width:min(310px,100%);height:222px;max-height:100%;min-height:0;border:1px solid var(--sl-line);border-radius:26px;background:var(--sl-soft);overflow:hidden;isolation:isolate}.ui-cmp-46 .sl-underlay{display:grid;place-content:center;justify-items:center;gap:9px;height:100%;padding:16px;text-align:center}.ui-cmp-46 .sl-mark{font-size:30px;font-weight:300}.ui-cmp-46 .sl-underlay p{font-size:12px;color:var(--sl-muted)}.ui-cmp-46 .sl-trigger{min-height:40px;padding:8px 20px;border:0;border-radius:99px;background:var(--sl-ink);color:var(--sl-paper);font-size:13px}.ui-cmp-46 .sl-layer{position:absolute;inset:0;display:flex;align-items:end;padding:9px}.ui-cmp-46 .sl-scrim{position:absolute;inset:0;width:100%;height:100%;border:0;background:#0002;backdrop-filter:blur(4px)}
.ui-cmp-46 .sl-sheet{position:relative;width:100%;max-height:100%;overflow:auto;overscroll-behavior:contain;animation:sl-cmp-46-rise .32s cubic-bezier(.2,.85,.25,1) both}.ui-cmp-46 .sl-actions{overflow:hidden;border-radius:19px;background:color-mix(in srgb,var(--sl-paper) 96%,transparent);backdrop-filter:blur(20px);box-shadow:0 5px 18px #00000012}.ui-cmp-46 header{padding:10px 14px;text-align:center}.ui-cmp-46 header h3{font-size:12px;font-weight:600;color:var(--sl-muted)}.ui-cmp-46 header p{font-size:11px;color:var(--sl-muted);margin-top:2px}
.ui-cmp-46 .sl-actions>button,.ui-cmp-46 .sl-cancel{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:42px;padding:8px 17px;border:0;border-top:1px solid var(--sl-line);background:transparent;font-size:14px}.ui-cmp-46 .sl-actions>button:hover{background:var(--sl-soft)}.ui-cmp-46 .sl-actions>button>span{font-size:20px;line-height:1}.ui-cmp-46 .sl-cancel{justify-content:center;margin-top:6px;border:0;border-radius:16px;background:var(--sl-paper);font-weight:600}.ui-cmp-46 .sl-sheet button:focus-visible{outline-offset:-4px}.ui-cmp-46 button:active{filter:brightness(.9)}
@keyframes sl-cmp-46-rise{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
@media(prefers-reduced-motion:reduce){.ui-cmp-46,.ui-cmp-46::before,.ui-cmp-46::after,.ui-cmp-46 *,.ui-cmp-46 *::before,.ui-cmp-46 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
