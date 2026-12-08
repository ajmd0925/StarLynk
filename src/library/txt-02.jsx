// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function LetterEntrance({title='预览之后，即可复制提示词和源码。',replay=0,dark=true,className = ''} = {}) {
  const units=title.match(/[A-Za-z0-9]+\s*|[^A-Za-z0-9]/gu)||[];
  return <div className={`ui-txt-02 ${className}`}>
    <h2 aria-label={title} className="letters" style={{color:dark?"#F8EEFF":"#48256d"}} key={replay}>{units.map((letter,i)=><span aria-hidden="true" key={i} style={{animationDelay:`${i*50}ms`}}>{letter}</span>)}</h2>
    <style>{`.ui-txt-02{position:relative;display:grid;place-items:center;width:100%;height:100%;font-family:ui-sans-serif,system-ui,sans-serif;color:inherit;box-sizing:border-box} .ui-txt-02 *{box-sizing:border-box} .ui-txt-02 button,.ui-txt-02 input{font:inherit} .ui-txt-02 button{cursor:pointer} .ui-txt-02 button:disabled{opacity:.45;cursor:not-allowed} .ui-txt-02 :focus-visible{outline:2px solid #E86AFD;outline-offset:5px}
.ui-txt-02 .letters{font-size:clamp(22px,3vw,38px);line-height:1.65;font-weight:650;color:#F8EEFF;text-align:center;margin:0;overflow:hidden}.ui-txt-02 .letters span{display:inline-block;white-space:pre;opacity:0;animation:ui-letter .42s cubic-bezier(.16,1,.3,1) forwards}@keyframes ui-letter{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
@keyframes ui-letter-fade{from{opacity:0}to{opacity:1}}
@media(prefers-reduced-motion:reduce){.ui-txt-02 *,.ui-txt-02 *::before,.ui-txt-02 *::after{animation:none!important;transition:none!important}.ui-txt-02 .letters{animation:ui-letter-fade .2s ease-out both!important}.ui-txt-02 .letters span{opacity:1;transform:none}}.ui-txt-02 .letters{max-width:100%;overflow-wrap:anywhere;text-wrap:balance}@media(prefers-reduced-motion:reduce){.ui-txt-02,.ui-txt-02::before,.ui-txt-02::after,.ui-txt-02 *,.ui-txt-02 *::before,.ui-txt-02 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
