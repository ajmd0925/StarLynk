// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useId } from 'react';

// Local palettes keep this file independently exportable.
const SL_BG_PALETTES = {
  '紫': ['#FCAEFB', '#E86AFD', '#C481FB', '#A54BF8', '#5A1FFB', '#430FC9'],
  '青': ['#BDF5FA', '#64E0E8', '#59BFD4', '#268DA9', '#17617E', '#123F59'],
  '暖': ['#FFE4B8', '#FFBC86', '#F69685', '#D96E69', '#A54259', '#6F2E48'],
  '绿': ['#E0F2BF', '#B8DF8A', '#80BF9A', '#4A9B7D', '#286959', '#18483F'],
  '墨': ['#B6C4D3', '#8296B0', '#586E8A', '#3D4C64', '#202B3E', '#111B2D'],
  '银': ['#F5F5F1', '#DFE4E6', '#BDC8CE', '#98A9B4', '#647986', '#405361'],
};

export default function PurpleDust({ className = '', palette = '绿', speed = 1, intensity = 1, paused = false } = {}) {
  const colors = SL_BG_PALETTES[palette] || SL_BG_PALETTES['绿'];
  const backgroundStyle = {
    ...Object.fromEntries(colors.map((color, index) => [`--color-${index + 1}`, color])),
    '--motion-speed': Number.isFinite(speed) ? Math.min(4, Math.max(.1, speed)) : 1,
    '--bg-intensity': Number.isFinite(intensity) ? Math.min(1.6, Math.max(.4, intensity)) : 1,
  };

  const grainId='dust-'+useId().replaceAll(':','');
  return <div className={`ui-bg-04 ${className}`} aria-hidden="true" data-paused={paused} style={backgroundStyle}><div className="dust-haze"/><div className="dust">{Array.from({length:90},(_,i)=><i key={i} style={{left:`${(i*73.37+7)%100}%`,top:`${(i*43.17+13)%100}%`,animationDelay:`calc(${-i*.35}s / var(--motion-speed))`,animationDuration:`calc(${2.5+i%6*.5}s / var(--motion-speed))`,'--dot-size':`${i%9===0?4:i%3===0?2.5:1.5}px`}}/>)}</div><svg className="grain" width="100%" height="100%"><filter id={grainId}><feTurbulence type="fractalNoise" baseFrequency=".78" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter={`url(#${grainId})`} opacity=".18"/></svg>
    <style>{`.ui-bg-04{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;isolation:isolate;background:linear-gradient(125deg,var(--color-4,#6443C6),var(--color-5,#4931B1) 55%,var(--color-3,#7144C8))}
.ui-bg-04 .dust-haze{position:absolute;inset:-20%;background:radial-gradient(ellipse at 35% 55%,color-mix(in srgb,var(--color-1,#E5B9FF) 37.65%,transparent),transparent 40%),radial-gradient(ellipse at 70% 30%,color-mix(in srgb,var(--color-2,#7CAEFF) 33.33%,transparent),transparent 45%);transform:rotate(-25deg)}
.ui-bg-04 .dust{position:absolute;inset:0}.ui-bg-04 i{position:absolute;width:var(--dot-size);height:var(--dot-size);border-radius:50%;background:var(--color-1,#FFF5FF);opacity:.9;box-shadow:0 0 5px #FFFFFFA0,0 0 12px color-mix(in srgb,var(--color-2,#D4C5FF) 50.20%,transparent);animation:ui-dust calc(5s / var(--motion-speed)) ease-in-out infinite}
.ui-bg-04 i:nth-child(9n)::after{content:'';position:absolute;left:50%;top:50%;width:10px;height:1px;background:#FFFFFFA0;transform:translate(-50%,-50%)}
.ui-bg-04 .grain{position:absolute;inset:0;mix-blend-mode:soft-light;pointer-events:none}
@keyframes ui-dust{50%{opacity:.25;transform:translate(22px,-36px)}to{transform:translate(0,0)}}
@media(prefers-reduced-motion:reduce){.ui-bg-04,.ui-bg-04 *{animation:none!important}}.ui-bg-04[data-paused="true"],.ui-bg-04[data-paused="true"] *,.ui-bg-04[data-paused="true"] *::before,.ui-bg-04[data-paused="true"] *::after{animation-play-state:paused!important}@media(prefers-reduced-motion:reduce){.ui-bg-04,.ui-bg-04::before,.ui-bg-04::after,.ui-bg-04 *,.ui-bg-04 *::before,.ui-bg-04 *::after{animation:none!important;transition:none!important}}
.ui-bg-04 .dust,.ui-bg-04 .dust-haze{opacity:clamp(0,calc(var(--bg-intensity) * .8),1)}
`}</style>
  </div>;
}
