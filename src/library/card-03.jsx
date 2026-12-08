// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function RevealCard({title='扫光标题',description='细腻的一束光，扫过每一个字。为你的标题添一点灵动。',className = ''} = {}) {

  return <div className={`ui-card-03 ${className}`}>
    <div className="reveal-card" tabIndex={0}><div className="art"><span>✳</span></div><h3>{title}</h3><div className="reveal-layer"><p>{description}</p><span>细节预览</span></div></div>
    <style>{`.ui-card-03{position:relative;display:grid;place-items:center;width:100%;height:100%;font-family:ui-sans-serif,system-ui,sans-serif;color:inherit;box-sizing:border-box} .ui-card-03 *{box-sizing:border-box} .ui-card-03 button,.ui-card-03 input{font:inherit} .ui-card-03 button{cursor:pointer} .ui-card-03 button:disabled{opacity:.45;cursor:not-allowed} .ui-card-03 :focus-visible{outline:2px solid #E86AFD;outline-offset:5px}
.ui-card-03 .reveal-card{position:relative;width:min(240px,80%);aspect-ratio:4/3;border-radius:16px;overflow:hidden;background:#fff;color:#2A1450}.ui-card-03 .art{height:70%;display:grid;place-items:center;background:linear-gradient(130deg,#FCAEFB,#C481FB,#A54BF8)}.ui-card-03 .art>span{font-size:78px;color:#ffffffaa}.ui-card-03 h3{font-size:14px;padding:0 18px;margin:15px 0}.ui-card-03 .reveal-layer{position:absolute;bottom:0;left:0;right:0;height:60%;padding:18px;background:#351966eb;backdrop-filter:blur(12px);color:white;transform:translateY(100%);transition:transform .25s}.ui-card-03 .reveal-layer p{font-size:12px;line-height:1.7;margin:0 0 12px}.ui-card-03 .reveal-layer>span{font-size:12px;color:#FCAEFB}.ui-card-03 .reveal-card:hover .reveal-layer,.ui-card-03 .reveal-card:focus-visible .reveal-layer{transform:translateY(0)}
@media(prefers-reduced-motion:reduce){.ui-card-03 *,.ui-card-03 *::before,.ui-card-03 *::after{animation:none!important;transition:none!important}}@media(hover:none){.ui-card-03 .reveal-layer{transform:translateY(0)}}@media(prefers-reduced-motion:reduce){.ui-card-03,.ui-card-03::before,.ui-card-03::after,.ui-card-03 *,.ui-card-03 *::before,.ui-card-03 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
