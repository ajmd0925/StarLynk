// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function ChromaticText({children='PREVIEW',dark=true,className = ''} = {}) {

  return <div className={`ui-txt-03 ${className}`}>
    <span className="chromatic" style={{"--text":dark?"white":"#48256d"}} tabIndex={0}>{children}</span>
    <style>{`.ui-txt-03{position:relative;display:grid;place-items:center;width:100%;height:100%;font-family:ui-sans-serif,system-ui,sans-serif;color:inherit;box-sizing:border-box} .ui-txt-03 *{box-sizing:border-box} .ui-txt-03 button,.ui-txt-03 input{font:inherit} .ui-txt-03 button{cursor:pointer} .ui-txt-03 button:disabled{opacity:.45;cursor:not-allowed} .ui-txt-03 :focus-visible{outline:2px solid #E86AFD;outline-offset:5px}
.ui-txt-03 .chromatic{color:var(--text);font-size:clamp(28px,4vw,50px);font-weight:800;letter-spacing:.08em;transition:text-shadow .15s}.ui-txt-03 .chromatic:hover,.ui-txt-03 .chromatic:focus-visible{text-shadow:-2px 0 #E86AFD,2px 0 #5A1FFB;animation:ui-chromatic .6s cubic-bezier(.22,1,.36,1) 1}@keyframes ui-chromatic{50%{transform:translateX(1px)}}@media(hover:none){.ui-txt-03 .chromatic:hover{animation:none;text-shadow:none;color:#FCAEFB}}
@media(prefers-reduced-motion:reduce){.ui-txt-03 *,.ui-txt-03 *::before,.ui-txt-03 *::after{animation:none!important;transition:none!important}.ui-txt-03 .chromatic:hover{transform:none;text-shadow:none;color:#FCAEFB}}@media(prefers-reduced-motion:reduce){.ui-txt-03 .chromatic:focus-visible{transform:none;text-shadow:none;color:#FCAEFB}}@media(prefers-reduced-motion:reduce){.ui-txt-03,.ui-txt-03::before,.ui-txt-03::after,.ui-txt-03 *,.ui-txt-03 *::before,.ui-txt-03 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
