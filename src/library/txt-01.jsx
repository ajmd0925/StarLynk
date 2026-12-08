// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function ShimmerTitle({children = undefined,dark=true,title='做好的组件和动效，都在这里。',className = ''} = {}) {

  return <div className={`ui-txt-01 ${className}`}>
    <h2 className="shimmer" style={{"--text-end":dark?"#C481FB":"#5A1FFB"}}>{children||title}</h2>
    <style>{`.ui-txt-01{container-type:inline-size;position:relative;display:grid;place-items:center;width:100%;height:100%;font-family:ui-sans-serif,system-ui,sans-serif;color:inherit;box-sizing:border-box} .ui-txt-01 *{box-sizing:border-box} .ui-txt-01 button,.ui-txt-01 input{font:inherit} .ui-txt-01 button{cursor:pointer} .ui-txt-01 button:disabled{opacity:.45;cursor:not-allowed} .ui-txt-01 :focus-visible{outline:2px solid #E86AFD;outline-offset:5px}
.ui-txt-01 .shimmer{margin:0;font-weight:750;font-size:clamp(24px,4vw,54px);font-size:clamp(24px,6cqw,54px);max-width:100%;text-wrap:balance;line-height:1.4;text-align:center;background-image:linear-gradient(110deg,transparent 42%,#fff9 48%,#fff 50%,transparent 56%),linear-gradient(90deg,#FCAEFB,#E86AFD,var(--text-end));background-size:250% 100%,100% 100%;background-position:180% 0,0 0;background-clip:text;color:transparent;animation:ui-shimmer 3.8s linear infinite}@keyframes ui-shimmer{0%{background-position:180% 0,0 0}74%,100%{background-position:-80% 0,0 0}}
@media(prefers-reduced-motion:reduce){.ui-txt-01 *,.ui-txt-01 *::before,.ui-txt-01 *::after{animation:none!important;transition:none!important}}@media(prefers-reduced-motion:reduce){.ui-txt-01,.ui-txt-01::before,.ui-txt-01::after,.ui-txt-01 *,.ui-txt-01 *::before,.ui-txt-01 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
