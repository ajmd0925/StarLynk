// MIT · Copyright (c) 2026 StarLynk · 本站原创
const lights=[{x:8,y:13,size:31,color:'var(--color-1,#FFF0C9)'},{x:58,y:-8,size:43,color:'var(--color-2,#FFD8FD)'},{x:74,y:56,size:32,color:'var(--color-3,#B7ECFF)'},{x:32,y:53,size:24,color:'var(--color-2,#FFADF1)'},{x:43,y:21,size:13,color:'#FFFFFF'},{x:-9,y:70,size:27,color:'var(--color-4,#C5C0FF)'}];
// Local palettes keep this file independently exportable.
const SL_BG_PALETTES = {
  '紫': ['#FCAEFB', '#E86AFD', '#C481FB', '#A54BF8', '#5A1FFB', '#430FC9'],
  '青': ['#BDF5FA', '#64E0E8', '#59BFD4', '#268DA9', '#17617E', '#123F59'],
  '暖': ['#FFE4B8', '#FFBC86', '#F69685', '#D96E69', '#A54259', '#6F2E48'],
  '绿': ['#E0F2BF', '#B8DF8A', '#80BF9A', '#4A9B7D', '#286959', '#18483F'],
  '墨': ['#B6C4D3', '#8296B0', '#586E8A', '#3D4C64', '#202B3E', '#111B2D'],
  '银': ['#F5F5F1', '#DFE4E6', '#BDC8CE', '#98A9B4', '#647986', '#405361'],
};

export default function FloatingLights({ className = '', palette = '暖', speed = 1, intensity = 1, paused = false } = {}) {
  const colors = SL_BG_PALETTES[palette] || SL_BG_PALETTES['暖'];
  const backgroundStyle = {
    ...Object.fromEntries(colors.map((color, index) => [`--color-${index + 1}`, color])),
    '--motion-speed': Number.isFinite(speed) ? Math.min(4, Math.max(.1, speed)) : 1,
    '--bg-intensity': Number.isFinite(intensity) ? Math.min(1.6, Math.max(.4, intensity)) : 1,
  };

  return <div className={`ui-bg-03 ${className}`} aria-hidden="true" data-paused={paused} style={backgroundStyle}><div className="lights">{lights.map((light,i)=><i key={i} style={{left:`${light.x}%`,top:`${light.y}%`,width:`${light.size}%`,'--orb-color':light.color,animationDuration:`calc(${3+i*.4}s / var(--motion-speed))`,animationDelay:`calc(${-i*1.2}s / var(--motion-speed))`}}/>)}</div>
    <style>{`.ui-bg-03{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(ellipse at 70% 10%,var(--color-3,#B55AE1),transparent 70%),linear-gradient(135deg,var(--color-4,#8950CF),var(--color-5,#5638B8))}
.ui-bg-03 .lights{position:absolute;inset:0}
.ui-bg-03 i{position:absolute;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 33% 28%,#FFFFFFCC,var(--orb-color) 35%,color-mix(in srgb,var(--orb-color) 45%,transparent) 65%,transparent 73%);box-shadow:inset 1px 2px 9px #FFFFFF70,0 0 28px color-mix(in srgb,var(--orb-color) 35%,transparent);opacity:.8;filter:blur(1px);animation:ui-float-light calc(5s / var(--motion-speed)) ease-in-out infinite alternate}
@keyframes ui-float-light{to{transform:translate(40%,-38%) scale(.75);opacity:.55}}
@media(prefers-reduced-motion:reduce){.ui-bg-03,.ui-bg-03 *{animation:none!important}}.ui-bg-03[data-paused="true"],.ui-bg-03[data-paused="true"] *,.ui-bg-03[data-paused="true"] *::before,.ui-bg-03[data-paused="true"] *::after{animation-play-state:paused!important}@media(prefers-reduced-motion:reduce){.ui-bg-03,.ui-bg-03::before,.ui-bg-03::after,.ui-bg-03 *,.ui-bg-03 *::before,.ui-bg-03 *::after{animation:none!important;transition:none!important}}
.ui-bg-03 .lights{opacity:clamp(0,calc(var(--bg-intensity) * .8),1)}
`}</style>
  </div>;
}
