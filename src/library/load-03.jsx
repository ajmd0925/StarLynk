// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function InkDots({className = '',label='加载中'} = {}) {

  return <div className={`ui-load-03 ${className}`}>
    <div className="ink" role="status" aria-label={label}><i/><i/><i/></div>
    <style>{`.ui-load-03{position:relative;display:grid;place-items:center;width:100%;height:100%;font-family:ui-sans-serif,system-ui,sans-serif;color:inherit;box-sizing:border-box} .ui-load-03 *{box-sizing:border-box} .ui-load-03 button,.ui-load-03 input{font:inherit} .ui-load-03 button{cursor:pointer} .ui-load-03 button:disabled{opacity:.45;cursor:not-allowed} .ui-load-03 :focus-visible{outline:2px solid #E86AFD;outline-offset:5px}
.ui-load-03 .ink{position:relative;width:48px;height:48px;filter:blur(.3px);background:transparent}.ui-load-03 i{position:absolute;left:16px;top:16px;width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#E86AFD,#5A1FFB 75%);animation:ui-ink-center 1.6s ease-in-out infinite}.ui-load-03 i:first-child{animation-name:ui-ink-left}.ui-load-03 i:last-child{animation-name:ui-ink-right}@keyframes ui-ink-left{0%,100%{transform:translateX(0) scale(1)}25%{transform:scaleX(1.4)}50%{transform:translateX(-18px) scale(.65)}}@keyframes ui-ink-right{0%,100%{transform:translateX(0) scale(1)}25%{transform:scaleX(1.4)}50%{transform:translateX(18px) scale(.65)}}@keyframes ui-ink-center{50%{transform:scale(.7)}}
@media(prefers-reduced-motion:reduce){.ui-load-03 *,.ui-load-03 *::before,.ui-load-03 *::after{animation:none!important;transition:none!important}.ui-load-03 i:not(:nth-child(2)){display:none}}@media(prefers-reduced-motion:reduce){.ui-load-03 .ink i{opacity:.8}}@media(prefers-reduced-motion:reduce){.ui-load-03,.ui-load-03::before,.ui-load-03::after,.ui-load-03 *,.ui-load-03 *::before,.ui-load-03 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
