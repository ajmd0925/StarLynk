// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useEffect, useRef, useState } from 'react';

export default function Interaction23({ title = "暮色微光", dark = false } = {}) {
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
  const [picked,setPicked]=useState(false);
  return <div className="ui-int-23 sl-int23" data-dark={dark} style={{'--ink':dark?'#f4eefc':'#38294b','--paper':dark?'#3f2b55':'#fffcff'}}>
    <div className="panel"><button ref={field} type="button" className="swatch" aria-label="收藏光斑色卡" aria-pressed={picked} onClick={()=>setPicked(v=>!v)}><i aria-hidden="true"/><span>{title}<small>{picked?'已加入色彩手记':'轻移指针，唤醒光斑'}</small></span><b aria-hidden="true">{picked?'✓':'+'}</b></button><p className="status" role="status">{picked?'这一抹微光已收藏':'点击收藏这一抹微光'}</p></div>
    <style>{`.sl-int23{position:relative;display:grid;place-items:center;width:100%;height:100%;min-width:0;font:13px/1.5 ui-sans-serif,system-ui,sans-serif;color:var(--ink);isolation:isolate}.sl-int23 *,.sl-int23 *::before,.sl-int23 *::after{box-sizing:border-box}.sl-int23 button,.sl-int23 input{font:inherit}.sl-int23 button{cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}.sl-int23 button:disabled{opacity:.45;cursor:not-allowed}.sl-int23 :focus-visible{outline:3px solid var(--color-4,#A54BF8);outline-offset:4px}.sl-int23 .panel{position:relative;width:min(280px,calc(100% - 40px));padding:20px;border:1px solid color-mix(in srgb,var(--color-3,#C481FB) 35%,transparent);border-radius:18px;background:var(--paper)}.sl-int23 .title{display:block;font-size:12px;font-weight:600;margin:0 0 16px}.sl-int23 .status{font-size:10px;line-height:1.6;min-height:16px;margin:14px 0 0;opacity:.75}.sl-int23 .action{position:relative;min-height:44px;border:0;border-radius:12px;background:var(--color-5,#5A1FFB);color:#fff;padding:10px 18px;font-weight:600}.sl-int23 .quiet{padding:7px 11px;border-radius:9px;border:1px solid var(--color-3,#C481FB);background:transparent;color:var(--ink);font-size:11px}.sl-int23 .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.sl-int23 svg{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.sl-int23 .swatch{position:relative;overflow:hidden;width:100%;height:132px;padding:18px;text-align:left;border:1px solid var(--color-3,#C481FB);border-radius:15px;background:linear-gradient(130deg,var(--color-6,#430FC9),var(--color-4,#A54BF8));color:white}.sl-int23 .swatch i{position:absolute;inset:0;background:radial-gradient(circle 75px at var(--px,50%) var(--py,50%),color-mix(in srgb,var(--color-1,#FCAEFB) 80%,transparent),transparent);opacity:.55}.sl-int23 .swatch>span{position:relative;font-size:15px;letter-spacing:2px}.sl-int23 .swatch small{display:block;letter-spacing:0;font-size:9px;margin-top:8px}.sl-int23 .swatch>b{position:absolute;right:14px;bottom:12px;font-size:18px}
.ui-int-23 .swatch small{font-size:11px;line-height:1.7} .ui-int-23 .swatch>span{letter-spacing:.08em} .ui-int-23 .swatch{border:1px solid color-mix(in srgb,var(--color-3,#C481FB) 45%,transparent)}
.ui-int-23 .status{font-size:12px;line-height:1.7;opacity:.85;overflow-wrap:anywhere} .ui-int-23 .title,.ui-int-23 h3,.ui-int-23 strong{overflow-wrap:anywhere} .ui-int-23 button{touch-action:manipulation}
@media(prefers-reduced-motion:reduce){.sl-int23,.sl-int23::before,.sl-int23::after,.sl-int23 *,.sl-int23 *::before,.sl-int23 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}@media(prefers-reduced-motion:reduce){.ui-int-23,.ui-int-23::before,.ui-int-23::after,.ui-int-23 *,.ui-int-23 *::before,.ui-int-23 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
