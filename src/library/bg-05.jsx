// MIT · Copyright (c) 2026 StarLynk · 本站原创
// Local palettes keep this file independently exportable.
const SL_BG_PALETTES = {
  '紫': ['#FCAEFB', '#E86AFD', '#C481FB', '#A54BF8', '#5A1FFB', '#430FC9'],
  '青': ['#BDF5FA', '#64E0E8', '#59BFD4', '#268DA9', '#17617E', '#123F59'],
  '暖': ['#FFE4B8', '#FFBC86', '#F69685', '#D96E69', '#A54259', '#6F2E48'],
  '绿': ['#E0F2BF', '#B8DF8A', '#80BF9A', '#4A9B7D', '#286959', '#18483F'],
  '墨': ['#B6C4D3', '#8296B0', '#586E8A', '#3D4C64', '#202B3E', '#111B2D'],
  '银': ['#F5F5F1', '#DFE4E6', '#BDC8CE', '#98A9B4', '#647986', '#405361'],
};

export default function RippleRings({ className = '', palette = '墨', speed = 1, intensity = 1, paused = false } = {}) {
  const colors = SL_BG_PALETTES[palette] || SL_BG_PALETTES['墨'];
  const backgroundStyle = {
    ...Object.fromEntries(colors.map((color, index) => [`--color-${index + 1}`, color])),
    '--motion-speed': Number.isFinite(speed) ? Math.min(4, Math.max(.1, speed)) : 1,
    '--bg-intensity': Number.isFinite(intensity) ? Math.min(1.6, Math.max(.4, intensity)) : 1,
  };

  return <div className={`ui-bg-05 ${className}`} aria-hidden="true" data-paused={paused} style={backgroundStyle}><div className="ripple-core"/><div className="rings">{Array.from({length:5},(_,i)=><i key={i} style={{'--ring-delay':`calc(${-i}s / var(--motion-speed))`,'--ring-scale':.28+i*.33}}/>)}</div>
    <style>{`.ui-bg-05{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(ellipse at 50% 48%,var(--color-1,#CF91F1) 0%,var(--color-3,#8D52D6) 32%,var(--color-5,#5233C2) 85%)}
.ui-bg-05 .ripple-core{position:absolute;inset:0;background:radial-gradient(circle at 50% 48%,color-mix(in srgb,var(--color-1,#FFF5FF) 69.02%,transparent),transparent 14%)}
.ui-bg-05 .rings{position:absolute;left:50%;top:48%;width:75%;aspect-ratio:1;transform:translate(-50%,-50%)}
.ui-bg-05 i{position:absolute;inset:0;border-radius:50%;border:2px solid var(--color-1,#FFE0FF);box-shadow:0 0 12px color-mix(in srgb,var(--color-2,#FACFFF) 50.20%,transparent),inset 0 0 14px color-mix(in srgb,var(--color-1,#FCAEFB) 31.37%,transparent);animation:ui-ripple calc(5s / var(--motion-speed)) linear infinite;animation-delay:var(--ring-delay);opacity:0}
@keyframes ui-ripple{0%{transform:scale(.12);opacity:0}10%{opacity:.85}70%{opacity:.55}100%{transform:scale(1.8);opacity:0}}
@media(prefers-reduced-motion:reduce){.ui-bg-05,.ui-bg-05 *{animation:none!important}.ui-bg-05 i{opacity:.65;transform:scale(var(--ring-scale))}}.ui-bg-05[data-paused="true"],.ui-bg-05[data-paused="true"] *,.ui-bg-05[data-paused="true"] *::before,.ui-bg-05[data-paused="true"] *::after{animation-play-state:paused!important}@media(prefers-reduced-motion:reduce){.ui-bg-05,.ui-bg-05::before,.ui-bg-05::after,.ui-bg-05 *,.ui-bg-05 *::before,.ui-bg-05 *::after{animation:none!important;transition:none!important}}
.ui-bg-05 .rings,.ui-bg-05 .ripple-core{opacity:clamp(0,calc(var(--bg-intensity) * .8),1)}
`}</style>
  </div>;
}
