// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useEffect, useRef } from 'react';

export default function PointerTrail({className = '',label='在此区域移动指针试试'} = {}) {
  const stageRef = useRef(null);
  const dotRefs = useRef([]);
  const pointer = useRef({x:0,y:0});
  useEffect(()=>{
    const stage = stageRef.current;
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const hover = matchMedia('(hover: hover)');
    let frame, previousTime, points = [], inside = false;
    function localPointer() {
      const bounds = stage.getBoundingClientRect();
      return {
        x:(pointer.current.x-bounds.left)*stage.clientWidth/bounds.width,
        y:(pointer.current.y-bounds.top)*stage.clientHeight/bounds.height,
      };
    }
    function paint(point,index) {
      dotRefs.current[index].style.transform = `translate3d(${point.x}px,${point.y}px,0) translate(-50%,-50%)`;
    }
    function tick(now) {
      if (!inside) return;
      // Time-based smoothing keeps the same feel on both 60 Hz and faster displays.
      const follow = 1-Math.exp(-Math.min(now-previousTime,64)/35);
      previousTime = now;
      let target = localPointer();
      points.forEach((point,index)=>{
        point.x += (target.x-point.x)*follow;
        point.y += (target.y-point.y)*follow;
        paint(point,index);
        target = point;
      });
      frame=requestAnimationFrame(tick);
    }
    function stop() {
      inside = false;
      cancelAnimationFrame(frame);
      stage.classList.remove('tracking');
    }
    function move(event) {
      if (event.pointerType==='touch' || reducedMotion.matches || !hover.matches) {
        stop();
        return;
      }
      pointer.current = {x:event.clientX,y:event.clientY};
      if (inside) return;
      inside = true;
      const start = localPointer();
      points = dotRefs.current.map(()=>({...start}));
      points.forEach(paint);
      stage.classList.add('tracking');
      previousTime = performance.now();
      frame=requestAnimationFrame(tick);
    }
    stage.addEventListener('pointerenter',move);
    stage.addEventListener('pointermove',move);
    stage.addEventListener('pointerleave',stop);
    stage.addEventListener('pointercancel',stop);
    reducedMotion.addEventListener('change',stop);
    hover.addEventListener('change',stop);
    return ()=>{
      stop();
      stage.removeEventListener('pointerenter',move);
      stage.removeEventListener('pointermove',move);
      stage.removeEventListener('pointerleave',stop);
      stage.removeEventListener('pointercancel',stop);
      reducedMotion.removeEventListener('change',stop);
      hover.removeEventListener('change',stop);
    };
  },[]);
  return <div className={`ui-int-02 ${className}`}>
    <div ref={stageRef} className="trail-stage" aria-label={label}><span>{label}</span>{Array.from({length:6},(_,i)=><i ref={node=>{dotRefs.current[i]=node;}} aria-hidden="true" key={i} style={{width:10-i,height:10-i,'--trail-opacity':1-i*.14,background:i===0?"#fff":i<3?"#FCAEFB":"#E86AFD"}}/>)}</div>
    <style>{`.ui-int-02{position:relative;display:grid;place-items:center;width:100%;height:100%;font-family:ui-sans-serif,system-ui,sans-serif;color:inherit;box-sizing:border-box} .ui-int-02 *{box-sizing:border-box} .ui-int-02 button,.ui-int-02 input{font:inherit} .ui-int-02 button{cursor:pointer} .ui-int-02 button:disabled{opacity:.45;cursor:not-allowed} .ui-int-02 :focus-visible{outline:2px solid #E86AFD;outline-offset:5px}
.ui-int-02 .trail-stage{position:relative;width:min(400px,100%);height:240px;max-height:100%;border-radius:18px;overflow:hidden;background:radial-gradient(ellipse at 30% 30%,#7442bd,#351966);display:grid;place-items:center;color:#eadcff99}.ui-int-02 .trail-stage>span{font-size:12px;pointer-events:none}.ui-int-02 .tracking{cursor:none}.ui-int-02 .trail-stage i{position:absolute;left:0;top:0;border-radius:50%;pointer-events:none;opacity:0;transform:translate(-50%,-50%);transition:opacity .2s ease-out;will-change:transform;box-shadow:0 0 8px #FCAEFB44}.ui-int-02 .tracking i{opacity:var(--trail-opacity)}@media(hover:none){.ui-int-02 .trail-stage i{display:none}.ui-int-02 .tracking{cursor:auto}}
@media(prefers-reduced-motion:reduce){.ui-int-02 *,.ui-int-02 *::before,.ui-int-02 *::after{animation:none!important;transition:none!important}.ui-int-02 .trail-stage i{display:none}.ui-int-02 .tracking{cursor:auto}}@media(prefers-reduced-motion:reduce){.ui-int-02,.ui-int-02::before,.ui-int-02::after,.ui-int-02 *,.ui-int-02 *::before,.ui-int-02 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
