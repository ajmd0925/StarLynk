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

export default function Background12({ palette = '银', speed = 1, intensity = 1, paused = false } = {}){
  const colors = SL_BG_PALETTES[palette] || SL_BG_PALETTES['银'];
  const backgroundStyle = {
    ...Object.fromEntries(colors.map((color, index) => [`--color-${index + 1}`, color])),
    '--motion-speed': Number.isFinite(speed) ? Math.min(4, Math.max(.1, speed)) : 1,
    '--bg-intensity': Number.isFinite(intensity) ? Math.min(1.6, Math.max(.4, intensity)) : 1,
  };

return <div className="ui-bg-12 sl-bg12" aria-hidden="true" data-paused={paused} style={backgroundStyle}><div className="heat"/><svg viewBox="0 0 400 280" preserveAspectRatio="none">{Array.from({length:13},(_,i)=><path key={i} d={`M -60 ${305-i*23} C 60 ${175-i*18},90 ${360-i*26},205 ${215-i*20} S 350 ${210-i*17},460 ${80-i*22}`} style={{'--i':i}}/>)}</svg>
<style>{`.sl-bg12{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;isolation:isolate;pointer-events:none}.sl-bg12 *{box-sizing:border-box}

.sl-bg12{background:linear-gradient(120deg,#fff1cf,#fffaf1 65%,color-mix(in srgb,var(--color-1,#FCAEFB) 28%,white))}
.sl-bg12 .heat{position:absolute;inset:0;background:radial-gradient(ellipse at 12% 95%,color-mix(in srgb,var(--color-2,#E86AFD) 70%,#ffba75),transparent 60%)}
.sl-bg12 svg{position:absolute;inset:-6%;width:112%;height:112%}.sl-bg12 path{fill:none;stroke:var(--color-4,#A54BF8);stroke-width:1.5;opacity:.55;animation:sl-bg12-heat calc(5s / var(--motion-speed)) ease-in-out infinite alternate;animation-delay:calc(var(--i)*-.45s / var(--motion-speed))}
.sl-bg12 path:nth-child(3n){stroke:white;stroke-width:4;opacity:.8}
@keyframes sl-bg12-heat{to{transform:translate(-26px,-24px) skewX(10deg);opacity:.3}}

.sl-bg12[data-paused="true"],.sl-bg12[data-paused="true"]::before,.sl-bg12[data-paused="true"]::after,.sl-bg12[data-paused="true"] *,.sl-bg12[data-paused="true"] *::before,.sl-bg12[data-paused="true"] *::after{animation-play-state:paused!important}.sl-bg12 path{vector-effect:non-scaling-stroke;stroke-linecap:round;opacity:.48} .sl-bg12 path:nth-child(3n){stroke-width:2.8;opacity:.7} .sl-bg12 .heat{opacity:.8}
@media(prefers-reduced-motion:reduce){.sl-bg12,.sl-bg12::before,.sl-bg12::after,.sl-bg12 *,.sl-bg12 *::before,.sl-bg12 *::after{animation:none!important;transition:none!important}}@media(prefers-reduced-motion:reduce){.ui-bg-12,.ui-bg-12::before,.ui-bg-12::after,.ui-bg-12 *,.ui-bg-12 *::before,.ui-bg-12 *::after{animation:none!important;transition:none!important}}
.ui-bg-12 svg,.ui-bg-12 .heat{filter:opacity(clamp(0,calc(var(--bg-intensity) * .8),1))}
`}</style></div>;
}
