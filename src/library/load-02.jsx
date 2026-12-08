// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function WaveDots({className = '',label='加载中'} = {}) {

  return <div className={`ui-load-02 ${className}`}>
    <div className="dots" role="status" aria-label={label}>{["#FCAEFB","#E86AFD","#C481FB","#A54BF8","#5A1FFB"].map((color,i)=><i key={i} style={{background:color,animationDelay:`${i*120}ms`}}/>)}</div>
    <style>{`.ui-load-02{position:relative;display:grid;place-items:center;width:100%;height:100%;font-family:ui-sans-serif,system-ui,sans-serif;color:inherit;box-sizing:border-box} .ui-load-02 *{box-sizing:border-box} .ui-load-02 button,.ui-load-02 input{font:inherit} .ui-load-02 button{cursor:pointer} .ui-load-02 button:disabled{opacity:.45;cursor:not-allowed} .ui-load-02 :focus-visible{outline:2px solid #E86AFD;outline-offset:5px}
.ui-load-02 .dots{display:flex;gap:9px}.ui-load-02 i{width:8px;height:8px;border-radius:50%;animation:ui-dot-wave 1.3s ease-in-out infinite}@keyframes ui-dot-wave{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-8px)}}
@media(prefers-reduced-motion:reduce){.ui-load-02 *,.ui-load-02 *::before,.ui-load-02 *::after{animation:none!important;transition:none!important}}@media(prefers-reduced-motion:reduce){.ui-load-02 .dots i{opacity:.8;transform:none}}@media(prefers-reduced-motion:reduce){.ui-load-02,.ui-load-02::before,.ui-load-02::after,.ui-load-02 *,.ui-load-02 *::before,.ui-load-02 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
