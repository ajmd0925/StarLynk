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

export default function BreathingGrid({ className = '', palette = '青', speed = 1, intensity = 1, paused = false } = {}) {
  const colors = SL_BG_PALETTES[palette] || SL_BG_PALETTES['青'];
  const backgroundStyle = {
    ...Object.fromEntries(colors.map((color, index) => [`--color-${index + 1}`, color])),
    '--motion-speed': Number.isFinite(speed) ? Math.min(4, Math.max(.1, speed)) : 1,
    '--bg-intensity': Number.isFinite(intensity) ? Math.min(1.6, Math.max(.4, intensity)) : 1,
  };

  return <div className={`ui-bg-02 ${className}`} aria-hidden="true" data-paused={paused} style={backgroundStyle}><div className="grid-glow"/><div className="breathing-grid"/><div className="grid-sweep"/>
    <style>{`.ui-bg-02{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;isolation:isolate;background:linear-gradient(145deg,var(--color-4,#7254E8),var(--color-5,#4331B9) 65%,var(--color-6,#5438C9))}
.ui-bg-02 .grid-glow{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 65%,color-mix(in srgb,var(--color-1,#A2EAFF) 40.00%,transparent),transparent 65%)}
.ui-bg-02 .breathing-grid{position:absolute;inset:-8%;background-image:linear-gradient(color-mix(in srgb,var(--color-1,#D9F3FF) 40.00%,transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in srgb,var(--color-1,#D9F3FF) 40.00%,transparent) 1px,transparent 1px),radial-gradient(circle,#fff 1.7px,transparent 2.5px);background-size:32px 32px,32px 32px,64px 64px;animation:ui-grid-breathe calc(5s / var(--motion-speed)) ease-in-out infinite;transform-origin:center}
.ui-bg-02 .grid-sweep{position:absolute;inset:-100% 0;background:linear-gradient(transparent 45%,color-mix(in srgb,var(--color-2,#AAF4FF) 18.82%,transparent) 49%,color-mix(in srgb,var(--color-1,#DBFFFF) 46.67%,transparent) 50%,color-mix(in srgb,var(--color-2,#AAF4FF) 18.82%,transparent) 51%,transparent 55%);animation:ui-grid-sweep calc(5s / var(--motion-speed)) linear infinite}
@keyframes ui-grid-breathe{50%{opacity:.25;transform:scale(1.16)}}
@keyframes ui-grid-sweep{from{transform:translateY(-30%)}to{transform:translateY(30%)}}
@media(prefers-reduced-motion:reduce){.ui-bg-02,.ui-bg-02 *{animation:none!important}.ui-bg-02 .grid-sweep{opacity:.45}}.ui-bg-02[data-paused="true"],.ui-bg-02[data-paused="true"] *,.ui-bg-02[data-paused="true"] *::before,.ui-bg-02[data-paused="true"] *::after{animation-play-state:paused!important}@media(prefers-reduced-motion:reduce){.ui-bg-02,.ui-bg-02::before,.ui-bg-02::after,.ui-bg-02 *,.ui-bg-02 *::before,.ui-bg-02 *::after{animation:none!important;transition:none!important}}
.ui-bg-02 .grid-glow,.ui-bg-02 .breathing-grid,.ui-bg-02 .grid-sweep{filter:opacity(clamp(0,calc(var(--bg-intensity) * .8),1))}
`}</style>
  </div>;
}
