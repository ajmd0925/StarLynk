// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useEffect, useRef, useState } from 'react';

export default function Interaction22({ title = "寻找你的星点", dark = false } = {}) {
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
  const [marked,setMarked]=useState(false);
  return <div className="ui-int-22 sl-int22" data-dark={dark} style={{'--ink':dark?'#f4eefc':'#38294b','--paper':dark?'#3f2b55':'#fffcff'}}>
    <div className="panel"><button ref={field} type="button" className="star-map" aria-label="标记这颗星" aria-pressed={marked} onClick={()=>setMarked(v=>!v)}><span className="grid" aria-hidden="true"/><span className="star" aria-hidden="true">✦</span><span className="cross" aria-hidden="true"/><b>{marked?'星点已标记':title}</b></button><p className="status" role="status">{marked?'坐标已收入星图':'移动探索，点击或按空格标记'}</p></div>
    <style>{`.sl-int22{position:relative;display:grid;place-items:center;width:100%;height:100%;min-width:0;font:13px/1.5 ui-sans-serif,system-ui,sans-serif;color:var(--ink);isolation:isolate}.sl-int22 *,.sl-int22 *::before,.sl-int22 *::after{box-sizing:border-box}.sl-int22 button,.sl-int22 input{font:inherit}.sl-int22 button{cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}.sl-int22 button:disabled{opacity:.45;cursor:not-allowed}.sl-int22 :focus-visible{outline:3px solid var(--color-4,#A54BF8);outline-offset:4px}.sl-int22 .panel{position:relative;width:min(280px,calc(100% - 40px));padding:20px;border:1px solid color-mix(in srgb,var(--color-3,#C481FB) 35%,transparent);border-radius:18px;background:var(--paper)}.sl-int22 .title{display:block;font-size:12px;font-weight:600;margin:0 0 16px}.sl-int22 .status{font-size:10px;line-height:1.6;min-height:16px;margin:14px 0 0;opacity:.75}.sl-int22 .action{position:relative;min-height:44px;border:0;border-radius:12px;background:var(--color-5,#5A1FFB);color:#fff;padding:10px 18px;font-weight:600}.sl-int22 .quiet{padding:7px 11px;border-radius:9px;border:1px solid var(--color-3,#C481FB);background:transparent;color:var(--ink);font-size:11px}.sl-int22 .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.sl-int22 svg{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.sl-int22 .star-map{position:relative;width:100%;height:132px;overflow:hidden;border:1px solid var(--color-3,#C481FB);border-radius:12px;background:color-mix(in srgb,var(--color-6,#430FC9) 12%,var(--paper));color:var(--ink)}.sl-int22 .grid{position:absolute;inset:0;background-image:linear-gradient(color-mix(in srgb,var(--color-3,#C481FB) 18%,transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in srgb,var(--color-3,#C481FB) 18%,transparent) 1px,transparent 1px);background-size:24px 24px}.sl-int22 .star{position:absolute;top:30%;left:65%;font-size:27px;color:var(--color-4,#A54BF8)}.sl-int22 .cross{position:absolute;left:var(--px,50%);top:var(--py,50%);width:28px;height:28px;border:1px solid var(--color-4,#A54BF8);border-radius:50%;transform:translate(-50%,-50%);opacity:.5}.sl-int22 .cross::before,.sl-int22 .cross::after{content:'';position:absolute;background:var(--color-4,#A54BF8)}.sl-int22 .cross::before{height:1px;width:40px;left:-7px;top:12px}.sl-int22 .cross::after{width:1px;height:40px;top:-7px;left:12px}.sl-int22 [data-tracking] .cross{opacity:1}.sl-int22 .star-map>b{position:absolute;left:12px;bottom:10px;font-size:10px;font-weight:500}.sl-int22 [aria-pressed=true] .star{outline:1px dashed var(--color-4,#A54BF8);outline-offset:5px}
.ui-int-22 .star-map>b{font-size:12px;right:12px;line-height:1.6} .ui-int-22 .star{font-size:30px} .ui-int-22 .grid{opacity:.7}
.ui-int-22 .status{font-size:12px;line-height:1.7;opacity:.85;overflow-wrap:anywhere} .ui-int-22 .title,.ui-int-22 h3,.ui-int-22 strong{overflow-wrap:anywhere} .ui-int-22 button{touch-action:manipulation}
@media(prefers-reduced-motion:reduce){.sl-int22,.sl-int22::before,.sl-int22::after,.sl-int22 *,.sl-int22 *::before,.sl-int22 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}@media(prefers-reduced-motion:reduce){.ui-int-22,.ui-int-22::before,.ui-int-22::after,.ui-int-22 *,.ui-int-22 *::before,.ui-int-22 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
