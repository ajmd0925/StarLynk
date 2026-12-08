// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useEffect, useRef, useState } from 'react';

export default function Interaction25({ label = "记录罗盘朝向", dark = false } = {}) {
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
  const [saved,setSaved]=useState(false);
  return <div className="ui-int-25 sl-int25" data-dark={dark} style={{'--ink':dark?'#f4eefc':'#38294b','--paper':dark?'#3f2b55':'#fffcff'}}>
    <div className="panel compass-panel"><button ref={field} type="button" className="compass" aria-label={label} aria-pressed={saved} onClick={()=>setSaved(v=>!v)}><span className="north">北</span><span className="east">东</span><span className="south">南</span><span className="west">西</span><i className="needle" aria-hidden="true"/><b aria-hidden="true"/></button><p className="status" role="status">{saved?'朝向已记下，下一站随心':'轻移指针拨针，点击记录朝向'}</p></div>
    <style>{`.sl-int25{position:relative;display:grid;place-items:center;width:100%;height:100%;min-width:0;font:13px/1.5 ui-sans-serif,system-ui,sans-serif;color:var(--ink);isolation:isolate}.sl-int25 *,.sl-int25 *::before,.sl-int25 *::after{box-sizing:border-box}.sl-int25 button,.sl-int25 input{font:inherit}.sl-int25 button{cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}.sl-int25 button:disabled{opacity:.45;cursor:not-allowed}.sl-int25 :focus-visible{outline:3px solid var(--color-4,#A54BF8);outline-offset:4px}.sl-int25 .panel{position:relative;width:min(280px,calc(100% - 40px));padding:20px;border:1px solid color-mix(in srgb,var(--color-3,#C481FB) 35%,transparent);border-radius:18px;background:var(--paper)}.sl-int25 .title{display:block;font-size:12px;font-weight:600;margin:0 0 16px}.sl-int25 .status{font-size:10px;line-height:1.6;min-height:16px;margin:14px 0 0;opacity:.75}.sl-int25 .action{position:relative;min-height:44px;border:0;border-radius:12px;background:var(--color-5,#5A1FFB);color:#fff;padding:10px 18px;font-weight:600}.sl-int25 .quiet{padding:7px 11px;border-radius:9px;border:1px solid var(--color-3,#C481FB);background:transparent;color:var(--ink);font-size:11px}.sl-int25 .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.sl-int25 svg{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.sl-int25 .compass-panel{text-align:center}.sl-int25 .compass{position:relative;width:132px;height:132px;border:1px solid var(--color-3,#C481FB);border-radius:50%;background:repeating-conic-gradient(from -1deg,color-mix(in srgb,var(--color-3,#C481FB) 50%,transparent) 0 2deg,transparent 2deg 30deg);box-shadow:inset 0 0 0 8px var(--paper);color:var(--ink)}.sl-int25 .compass span{position:absolute;font-size:9px}.sl-int25 .north{top:11px;left:59px}.sl-int25 .south{bottom:11px;left:59px}.sl-int25 .east{right:13px;top:58px}.sl-int25 .west{left:13px;top:58px}.sl-int25 .needle{position:absolute;left:54px;top:31px;width:22px;height:68px;background:linear-gradient(var(--color-5,#5A1FFB) 50%,var(--color-1,#FCAEFB) 50%);clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);transform:rotate(var(--angle,-20deg))}.sl-int25 .compass>b{position:absolute;left:61px;top:61px;width:8px;height:8px;border-radius:50%;background:var(--paper);border:1px solid var(--color-4,#A54BF8)}.sl-int25 [aria-pressed=true]{border-width:2px}
.ui-int-25 .compass span{font-size:11px;font-weight:600} .ui-int-25 .needle{filter:drop-shadow(0 1px 1px #430fc926)}
.ui-int-25 .status{font-size:12px;line-height:1.7;opacity:.85;overflow-wrap:anywhere} .ui-int-25 .title,.ui-int-25 h3,.ui-int-25 strong{overflow-wrap:anywhere} .ui-int-25 button{touch-action:manipulation}
@media(prefers-reduced-motion:reduce){.sl-int25,.sl-int25::before,.sl-int25::after,.sl-int25 *,.sl-int25 *::before,.sl-int25 *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}@media(prefers-reduced-motion:reduce){.ui-int-25,.ui-int-25::before,.ui-int-25::after,.ui-int-25 *,.ui-int-25 *::before,.ui-int-25 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
