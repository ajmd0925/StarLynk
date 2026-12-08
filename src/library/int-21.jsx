// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useEffect, useRef, useState } from 'react';

export default function Interaction21({ title = "寄一份今日心情", dark = false } = {}) {
  const field = useRef(null);
  useEffect(() => {
    const node = field.current;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const hover = matchMedia('(hover: hover)');
    let frame = 0, previous = 0, active = false;
    const target = {x:0,y:0}, current = {x:0,y:0};
    const properties = ['--px','--py','--dx','--dy','--angle'];
    function stop() {
      active = false;
      cancelAnimationFrame(frame);
      frame = 0;
      node.removeAttribute('data-tracking');
      properties.forEach(name => node.style.removeProperty(name));
    }
    function tick(now) {
      if (!active) return;
      const bounds = node.getBoundingClientRect();
      const x = Math.max(0,Math.min(1,(target.x-bounds.left)/bounds.width));
      const y = Math.max(0,Math.min(1,(target.y-bounds.top)/bounds.height));
      const lerp = 1-Math.exp(-Math.min(now-previous,64)/45);
      previous = now;
      current.x += (x-current.x)*lerp;
      current.y += (y-current.y)*lerp;
      node.style.setProperty('--px',`${current.x*100}%`);
      node.style.setProperty('--py',`${current.y*100}%`);
      node.style.setProperty('--dx',`${(current.x-.5)*12}px`);
      node.style.setProperty('--dy',`${(current.y-.5)*12}px`);
      node.style.setProperty('--angle',`${(current.x-.5)*100}deg`);
      if(Math.abs(x-current.x)+Math.abs(y-current.y)<.001){active=false;frame=0;return;}
      frame = requestAnimationFrame(tick);
    }
    function move(event) {
      if (event.pointerType==='touch' || reduced.matches || !hover.matches) { stop(); return; }
      target.x=event.clientX; target.y=event.clientY;
      if (active) return;
      active=true; if(!node.hasAttribute('data-tracking')){current.x=.5; current.y=.5;}
      node.setAttribute('data-tracking','true');
      previous=performance.now(); frame=requestAnimationFrame(tick);
    }
    function visibility() { if (document.hidden) stop(); }
    node.addEventListener('pointerenter',move);
    node.addEventListener('pointermove',move);
    node.addEventListener('pointerleave',stop);
    node.addEventListener('pointercancel',stop);
    node.addEventListener('blur',stop);
    reduced.addEventListener('change',stop);
    hover.addEventListener('change',stop);
    window.addEventListener('blur',stop);
    document.addEventListener('visibilitychange',visibility);
    return () => {
      stop();
      node.removeEventListener('pointerenter',move);
      node.removeEventListener('pointermove',move);
      node.removeEventListener('pointerleave',stop);
      node.removeEventListener('pointercancel',stop);
      node.removeEventListener('blur',stop);
      reduced.removeEventListener('change',stop);
      hover.removeEventListener('change',stop);
      window.removeEventListener('blur',stop);
      document.removeEventListener('visibilitychange',visibility);
    };
  },[]);
  const [stamped,setStamped]=useState(false);
  return <div className="ui-int-21 sl-int21" data-dark={dark} style={{'--ink':dark?'#f4eefc':'#38294b','--paper':dark?'#3f2b55':'#fffcff'}}>
    <div className="panel"><strong className="title">{title}</strong><button ref={field} type="button" className="stamp-field" aria-label="给今日邮票盖章" aria-pressed={stamped} onClick={()=>setStamped(v=>!v)}><span className="stamp"><span aria-hidden="true">✧</span><small>今日灵感</small>{stamped&&<b className="seal">已寄出</b>}</span></button><p className="status" role="status">{stamped?'邮票已盖章，心意已收好':'移动指针靠近邮票，点击盖章'}</p></div>
    <style>{`.sl-int21{position:relative;display:grid;place-items:center;width:100%;height:100%;min-width:0;font:13px/1.5 ui-sans-serif,system-ui,sans-serif;color:var(--ink);isolation:isolate}.sl-int21 *,.sl-int21 *::before,.sl-int21 *::after{box-sizing:border-box}.sl-int21 button,.sl-int21 input{font:inherit}.sl-int21 button{cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}.sl-int21 button:disabled{opacity:.45;cursor:not-allowed}.sl-int21 :focus-visible{outline:3px solid var(--color-4,#A54BF8);outline-offset:4px}.sl-int21 .panel{position:relative;width:min(280px,calc(100% - 40px));padding:20px;border:1px solid color-mix(in srgb,var(--color-3,#C481FB) 35%,transparent);border-radius:18px;background:var(--paper)}.sl-int21 .title{display:block;font-size:12px;font-weight:600;margin:0 0 16px}.sl-int21 .status{font-size:10px;line-height:1.6;min-height:16px;margin:14px 0 0;opacity:.75}.sl-int21 .action{position:relative;min-height:44px;border:0;border-radius:12px;background:var(--color-5,#5A1FFB);color:#fff;padding:10px 18px;font-weight:600}.sl-int21 .quiet{padding:7px 11px;border-radius:9px;border:1px solid var(--color-3,#C481FB);background:transparent;color:var(--ink);font-size:11px}.sl-int21 .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.sl-int21 svg{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.sl-int21 .stamp-field{position:relative;display:grid;place-items:center;width:100%;height:112px;border:0;border-radius:12px;background:color-mix(in srgb,var(--color-3,#C481FB) 10%,var(--paper));color:var(--ink)}.sl-int21 .stamp{position:relative;width:88px;height:90px;display:grid;place-content:center;gap:3px;border:3px dotted var(--color-3,#C481FB);background:var(--paper);transform:translate3d(var(--dx,0px),var(--dy,0px),0)}.sl-int21 .stamp>span{font-size:28px;color:var(--color-4,#A54BF8);line-height:1}.sl-int21 small{font-size:10px}.sl-int21 .seal{position:absolute;right:-24px;bottom:10px;border:2px solid var(--color-5,#5A1FFB);color:var(--color-5,#5A1FFB);border-radius:50%;padding:7px 4px;font-size:10px;transform:rotate(-18deg);animation:sl-int21-stamp .25s ease-out 1}@keyframes sl-int21-stamp{from{opacity:0;transform:rotate(-18deg) scale(1.3)}}
.ui-int-21 .stamp{box-shadow:0 4px 10px #430fc918} .ui-int-21 .seal{right:-12px;font-size:11px} .ui-int-21 small{font-size:11px}
.ui-int-21 .status{font-size:12px;line-height:1.7;opacity:.85;overflow-wrap:anywhere} .ui-int-21 .title,.ui-int-21 h3,.ui-int-21 strong{overflow-wrap:anywhere} .ui-int-21 button{touch-action:manipulation}
@media(prefers-reduced-motion:reduce){.sl-int21,.sl-int21::before,.sl-int21::after,.sl-int21 *,.sl-int21 *::before,.sl-int21 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}@media(prefers-reduced-motion:reduce){.ui-int-21,.ui-int-21::before,.ui-int-21::after,.ui-int-21 *,.ui-int-21 *::before,.ui-int-21 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
