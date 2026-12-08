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

export default function Background14({ palette = '青', speed = 1, intensity = 1, paused = false } = {}){
  const colors = SL_BG_PALETTES[palette] || SL_BG_PALETTES['青'];
  const backgroundStyle = {
    ...Object.fromEntries(colors.map((color, index) => [`--color-${index + 1}`, color])),
    '--motion-speed': Number.isFinite(speed) ? Math.min(4, Math.max(.1, speed)) : 1,
    '--bg-intensity': Number.isFinite(intensity) ? Math.min(1.6, Math.max(.4, intensity)) : 1,
  };

return <div className="ui-bg-14 sl-bg14" aria-hidden="true" data-paused={paused} style={backgroundStyle}><svg viewBox="0 0 400 280" preserveAspectRatio="none">{Array.from({length:13},(_,i)=>{const x=i*40-40;return <path key={`v${i}`} d={`M ${x} -20 Q ${200+(x-200)*.65} 140 ${x} 300`}/>;})}{Array.from({length:11},(_,i)=>{const y=i*35-35;return <path key={`h${i}`} d={`M -20 ${y} Q 200 ${140+(y-140)*.6} 420 ${y}`}/>;})}</svg><div className="scan"/><div className="refresh"/>
<style>{`.sl-bg14{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;isolation:isolate;pointer-events:none}.sl-bg14 *{box-sizing:border-box}

.sl-bg14{background:radial-gradient(ellipse,#fffff2 20%,color-mix(in srgb,var(--color-1,#FCAEFB) 40%,#efffff) 90%)}
.sl-bg14 svg{position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(2px 0 0 color-mix(in srgb,var(--color-2,#E86AFD) 35%,transparent))}
.sl-bg14 path{fill:none;stroke:var(--color-5,#5A1FFB);stroke-width:1;opacity:.4}
.sl-bg14 .scan{position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent 0 3px,color-mix(in srgb,var(--color-6,#2A1450) 6%,transparent) 3px 4px);box-shadow:inset 0 0 40px #ffffffb0}
.sl-bg14 .refresh{position:absolute;inset:-50% 0;background:linear-gradient(transparent 43%,#ffffffb0 50%,transparent 57%);animation:sl-bg14-refresh calc(5s / var(--motion-speed)) linear infinite}
@keyframes sl-bg14-refresh{from{transform:translateY(-40%)}to{transform:translateY(40%)}}

.sl-bg14[data-paused="true"],.sl-bg14[data-paused="true"]::before,.sl-bg14[data-paused="true"]::after,.sl-bg14[data-paused="true"] *,.sl-bg14[data-paused="true"] *::before,.sl-bg14[data-paused="true"] *::after{animation-play-state:paused!important}.sl-bg14 path{vector-effect:non-scaling-stroke;stroke-width:.8;opacity:.35} .sl-bg14 .scan{opacity:.65} .sl-bg14 .refresh{opacity:.6}
@media(prefers-reduced-motion:reduce){.sl-bg14 .refresh{display:none}}
@media(prefers-reduced-motion:reduce){.sl-bg14,.sl-bg14::before,.sl-bg14::after,.sl-bg14 *,.sl-bg14 *::before,.sl-bg14 *::after{animation:none!important;transition:none!important}}@media(prefers-reduced-motion:reduce){.ui-bg-14,.ui-bg-14::before,.ui-bg-14::after,.ui-bg-14 *,.ui-bg-14 *::before,.ui-bg-14 *::after{animation:none!important;transition:none!important}}
.ui-bg-14 svg,.ui-bg-14 .refresh{opacity:clamp(0,calc(var(--bg-intensity) * .8),1)}
`}</style></div>;
}
