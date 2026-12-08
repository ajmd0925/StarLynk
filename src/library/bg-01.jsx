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

export default function PinkMist({ className = '', palette = '紫', speed = 1, intensity = 1, paused = false } = {}) {
  const colors = SL_BG_PALETTES[palette] || SL_BG_PALETTES['紫'];
  const backgroundStyle = {
    ...Object.fromEntries(colors.map((color, index) => [`--color-${index + 1}`, color])),
    '--motion-speed': Number.isFinite(speed) ? Math.min(4, Math.max(.1, speed)) : 1,
    '--bg-intensity': Number.isFinite(intensity) ? Math.min(1.6, Math.max(.4, intensity)) : 1,
  };

  const grainId='mist-'+useId().replaceAll(':','');
  return <div className={`ui-bg-01 ${className}`} aria-hidden="true" data-paused={paused} style={backgroundStyle}>
    <div className="mist-base"><i/><i/><i/><i/><svg className="grain" width="100%" height="100%"><filter id={grainId}><feTurbulence type="fractalNoise" baseFrequency=".78" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter={`url(#${grainId})`} opacity=".2"/></svg></div>
    <style>{`.ui-bg-01{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;isolation:isolate;--mist-light:var(--color-1,#FCAEFB);--mist-pink:var(--color-2,#E86AFD);--mist-mid:var(--color-3,#C481FB);--mist-violet:var(--color-4,#A54BF8);--mist-blue:var(--color-5,#5A1FFB)}
.ui-bg-01 .mist-base{position:absolute;inset:0;background:linear-gradient(115deg,var(--mist-light),var(--mist-pink) 28%,var(--mist-mid) 48%,var(--mist-violet) 67%,var(--mist-blue));overflow:hidden}
.ui-bg-01 i{position:absolute;width:70%;height:85%;border-radius:44% 56% 62% 38%;filter:blur(clamp(25px,4vw,64px));animation:ui-mist calc(4s / var(--motion-speed)) ease-in-out infinite alternate;will-change:transform}
.ui-bg-01 i:nth-child(1){left:-28%;top:-38%;background:var(--mist-light);opacity:.85;animation-delay:calc(-3s / var(--motion-speed))}
.ui-bg-01 i:nth-child(2){right:-20%;top:-20%;background:var(--mist-blue);opacity:.9;animation-name:ui-mist-cross;animation-delay:calc(-2.4s / var(--motion-speed));animation-duration:calc(5s / var(--motion-speed))}
.ui-bg-01 i:nth-child(3){left:-8%;bottom:-48%;background:var(--mist-pink);opacity:.9;animation-delay:calc(-3.1s / var(--motion-speed));animation-duration:calc(3.5s / var(--motion-speed))}
.ui-bg-01 i:nth-child(4){width:48%;height:62%;right:6%;bottom:-30%;background:var(--mist-mid);opacity:.75;animation-name:ui-mist-cross;animation-delay:calc(-1.2s / var(--motion-speed));animation-duration:calc(6s / var(--motion-speed))}
.ui-bg-01 .grain{position:absolute;inset:0;mix-blend-mode:soft-light;pointer-events:none}
@keyframes ui-mist{from{transform:translate(-12%,-8%) rotate(-12deg) scale(.95)}to{transform:translate(35%,28%) rotate(22deg) scale(1.18)}}
@keyframes ui-mist-cross{from{transform:translate(12%,-12%) rotate(15deg) scale(1.12)}to{transform:translate(-35%,24%) rotate(-18deg) scale(.92)}}
@media(prefers-reduced-motion:reduce){.ui-bg-01,.ui-bg-01 *{animation:none!important;will-change:auto}.ui-bg-01 i:nth-child(1){transform:translate(12%,10%)}.ui-bg-01 i:nth-child(2){transform:translate(-14%,8%)}}.ui-bg-01[data-paused="true"],.ui-bg-01[data-paused="true"] *,.ui-bg-01[data-paused="true"] *::before,.ui-bg-01[data-paused="true"] *::after{animation-play-state:paused!important}@media(prefers-reduced-motion:reduce){.ui-bg-01,.ui-bg-01::before,.ui-bg-01::after,.ui-bg-01 *,.ui-bg-01 *::before,.ui-bg-01 *::after{animation:none!important;transition:none!important}}
.ui-bg-01 .mist-base i{filter:blur(clamp(25px,4vw,64px)) brightness(var(--bg-intensity))}
`}</style>
  </div>;
}
