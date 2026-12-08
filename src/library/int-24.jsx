// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useEffect, useRef, useState } from 'react';

export default function Interaction24({ title = "光下看见细微纹理", dark = false } = {}) {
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
  const [open,setOpen]=useState(false);
  return <div className="ui-int-24 sl-int24" data-dark={dark} style={{'--ink':dark?'#f4eefc':'#38294b','--paper':dark?'#3f2b55':'#fffcff'}}>
    <div className="panel"><button ref={field} type="button" className="lens-field" aria-label="查看纹理笔记" aria-expanded={open} onClick={()=>setOpen(v=>!v)}><span className="texture" aria-hidden="true"/><i className="lens" aria-hidden="true"><b/></i><span className="lens-label">{open?'细纹像风，留在纸上':title}</span></button><p className="status" role="status">{open?'观察笔记已展开':'移入探照，点击展开观察笔记'}</p></div>
    <style>{`.sl-int24{position:relative;display:grid;place-items:center;width:100%;height:100%;min-width:0;font:13px/1.5 ui-sans-serif,system-ui,sans-serif;color:var(--ink);isolation:isolate}.sl-int24 *,.sl-int24 *::before,.sl-int24 *::after{box-sizing:border-box}.sl-int24 button,.sl-int24 input{font:inherit}.sl-int24 button{cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}.sl-int24 button:disabled{opacity:.45;cursor:not-allowed}.sl-int24 :focus-visible{outline:3px solid var(--color-4,#A54BF8);outline-offset:4px}.sl-int24 .panel{position:relative;width:min(280px,calc(100% - 40px));padding:20px;border:1px solid color-mix(in srgb,var(--color-3,#C481FB) 35%,transparent);border-radius:18px;background:var(--paper)}.sl-int24 .title{display:block;font-size:12px;font-weight:600;margin:0 0 16px}.sl-int24 .status{font-size:10px;line-height:1.6;min-height:16px;margin:14px 0 0;opacity:.75}.sl-int24 .action{position:relative;min-height:44px;border:0;border-radius:12px;background:var(--color-5,#5A1FFB);color:#fff;padding:10px 18px;font-weight:600}.sl-int24 .quiet{padding:7px 11px;border-radius:9px;border:1px solid var(--color-3,#C481FB);background:transparent;color:var(--ink);font-size:11px}.sl-int24 .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.sl-int24 svg{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.sl-int24 .lens-field{position:relative;isolation:isolate;overflow:hidden;width:100%;height:132px;border:1px solid var(--color-3,#C481FB);border-radius:12px;background:var(--paper);color:var(--ink)}.sl-int24 .texture{position:absolute;inset:0;background:repeating-linear-gradient(35deg,transparent 0 8px,color-mix(in srgb,var(--color-3,#C481FB) 30%,transparent) 9px 10px)}.sl-int24 .lens{position:absolute;left:var(--px,50%);top:var(--py,45%);width:64px;height:64px;border:2px solid var(--color-4,#A54BF8);border-radius:50%;transform:translate(-50%,-50%);background:radial-gradient(circle at 30% 20%,#ffffff70,color-mix(in srgb,var(--color-2,#E86AFD) 25%,transparent));box-shadow:0 4px 12px color-mix(in srgb,var(--color-5,#5A1FFB) 15%,transparent)}.sl-int24 .lens b{position:absolute;width:26px;height:4px;right:-19px;bottom:-6px;background:var(--color-4,#A54BF8);transform:rotate(45deg);border-radius:4px}.sl-int24 .lens-label{position:absolute;bottom:8px;left:10px;right:10px;padding:4px;border-radius:5px;font-size:10px;background:var(--paper)}
.ui-int-24 .lens-label{font-size:12px;line-height:1.6;padding:6px 8px} .ui-int-24 .lens{box-shadow:0 2px 8px #430fc920}
.ui-int-24 .status{font-size:12px;line-height:1.7;opacity:.85;overflow-wrap:anywhere} .ui-int-24 .title,.ui-int-24 h3,.ui-int-24 strong{overflow-wrap:anywhere} .ui-int-24 button{touch-action:manipulation}
@media(prefers-reduced-motion:reduce){.sl-int24,.sl-int24::before,.sl-int24::after,.sl-int24 *,.sl-int24 *::before,.sl-int24 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}@media(prefers-reduced-motion:reduce){.ui-int-24,.ui-int-24::before,.ui-int-24::after,.ui-int-24 *,.ui-int-24 *::before,.ui-int-24 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
