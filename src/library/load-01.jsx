// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function OrbitLoader({size=48,label='加载中',color='#E86AFD',innerColor='#5A1FFB',duration=1200,paused=false,className = ''} = {}) {

  return <div className={`ui-load-01 ${className}`} data-paused={paused} style={{"--orbit-duration":`${Math.max(1,duration)}ms`,"--inner-duration":`${Math.max(1,duration)*1.5}ms`}}>
    <svg width={Math.max(16,size)} height={Math.max(16,size)} viewBox="0 0 48 48" role="status" aria-label={label}><circle cx="24" cy="24" r="21" fill="none" stroke="#C481FB33" strokeWidth="2"/><circle className="outer" cx="24" cy="24" r="21" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeDasharray="36 96"/><circle cx="24" cy="24" r="13" fill="none" stroke="#C481FB33" strokeWidth="1.5"/><circle className="inner" cx="24" cy="24" r="13" fill="none" stroke={innerColor} strokeWidth="1.5" strokeLinecap="round" strokeDasharray="25 57"/></svg>
    <style>{`.ui-load-01{position:relative;display:grid;place-items:center;width:100%;height:100%;font-family:ui-sans-serif,system-ui,sans-serif;color:inherit;box-sizing:border-box} .ui-load-01 *{box-sizing:border-box} .ui-load-01 button,.ui-load-01 input{font:inherit} .ui-load-01 button{cursor:pointer} .ui-load-01 button:disabled{opacity:.45;cursor:not-allowed} .ui-load-01 :focus-visible{outline:2px solid #E86AFD;outline-offset:5px}
.ui-load-01 .outer,.ui-load-01 .inner{transform-origin:24px 24px;animation:ui-loader-orbit var(--orbit-duration) linear infinite}.ui-load-01 .inner{animation-duration:var(--inner-duration);animation-direction:reverse} .ui-load-01[data-paused="true"] .outer,.ui-load-01[data-paused="true"] .inner{animation-play-state:paused}@keyframes ui-loader-orbit{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.ui-load-01 *,.ui-load-01 *::before,.ui-load-01 *::after{animation:none!important;transition:none!important}}@media(prefers-reduced-motion:reduce){.ui-load-01,.ui-load-01::before,.ui-load-01::after,.ui-load-01 *,.ui-load-01 *::before,.ui-load-01 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
