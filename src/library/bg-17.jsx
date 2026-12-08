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

export default function Background17({ palette = '墨', speed = 1, intensity = 1, paused = false } = {}){
  const colors = SL_BG_PALETTES[palette] || SL_BG_PALETTES['墨'];
  const backgroundStyle = {
    ...Object.fromEntries(colors.map((color, index) => [`--color-${index + 1}`, color])),
    '--motion-speed': Number.isFinite(speed) ? Math.min(4, Math.max(.1, speed)) : 1,
    '--bg-intensity': Number.isFinite(intensity) ? Math.min(1.6, Math.max(.4, intensity)) : 1,
  };

return <div className="ui-bg-17 sl-bg17" aria-hidden="true" data-paused={paused} style={backgroundStyle}><div className="glow"/><svg viewBox="0 0 400 280" preserveAspectRatio="none"><g>{Array.from({length:14},(_,i)=><path key={`h${i}`} d={`M -20 ${95+i*15} C 65 ${-20+i*24},115 ${250-i*3},210 ${135+i*10} S 325 ${50+i*20},420 ${100+i*15}`}/>)}{Array.from({length:19},(_,i)=><path key={`v${i}`} d={`M ${i*25-20} 35 Q ${200+(i*25-220)*.55} 155 ${i*33-95} 300`}/>)}</g></svg>
<style>{`.sl-bg17{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;isolation:isolate;pointer-events:none}.sl-bg17 *{box-sizing:border-box}

.sl-bg17{background:linear-gradient(180deg,#faffef,color-mix(in srgb,var(--color-1,#FCAEFB) 28%,#eefbff))}
.sl-bg17 .glow{position:absolute;inset:0;background:radial-gradient(ellipse at 72% 45%,#fff 2%,transparent 65%)}
.sl-bg17 svg{position:absolute;inset:0;width:100%;height:100%}.sl-bg17 path{stroke:var(--color-5,#5A1FFB);stroke-width:.8;fill:none;opacity:.4}.sl-bg17 path:nth-child(4n){stroke:var(--color-2,#E86AFD);stroke-width:1.7;opacity:.7}
.sl-bg17 g{animation:sl-bg17-dune calc(5s / var(--motion-speed)) ease-in-out infinite alternate;transform-origin:50% 70%}
@keyframes sl-bg17-dune{to{transform:scaleY(1.3) translateY(-26px)}}

.sl-bg17[data-paused="true"],.sl-bg17[data-paused="true"]::before,.sl-bg17[data-paused="true"]::after,.sl-bg17[data-paused="true"] *,.sl-bg17[data-paused="true"] *::before,.sl-bg17[data-paused="true"] *::after{animation-play-state:paused!important}.sl-bg17 path{vector-effect:non-scaling-stroke;stroke-linecap:round} .sl-bg17 path:nth-child(4n){stroke-width:1.2;opacity:.6} .sl-bg17 .glow{opacity:.7}
@media(prefers-reduced-motion:reduce){.sl-bg17,.sl-bg17::before,.sl-bg17::after,.sl-bg17 *,.sl-bg17 *::before,.sl-bg17 *::after{animation:none!important;transition:none!important}}@media(prefers-reduced-motion:reduce){.ui-bg-17,.ui-bg-17::before,.ui-bg-17::after,.ui-bg-17 *,.ui-bg-17 *::before,.ui-bg-17 *::after{animation:none!important;transition:none!important}}
.ui-bg-17 svg{opacity:clamp(0,calc(var(--bg-intensity) * .8),1)}
`}</style></div>;
}
