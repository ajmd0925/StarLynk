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

export default function Background9({ palette = '暖', speed = 1, intensity = 1, paused = false } = {}){
  const colors = SL_BG_PALETTES[palette] || SL_BG_PALETTES['暖'];
  const backgroundStyle = {
    ...Object.fromEntries(colors.map((color, index) => [`--color-${index + 1}`, color])),
    '--motion-speed': Number.isFinite(speed) ? Math.min(4, Math.max(.1, speed)) : 1,
    '--bg-intensity': Number.isFinite(intensity) ? Math.min(1.6, Math.max(.4, intensity)) : 1,
  };

return <div className="ui-bg-09 sl-bg9" aria-hidden="true" data-paused={paused} style={backgroundStyle}><div className="sun"/><div className="terrace t1"/><div className="terrace t2"/><div className="terrace t3"/><div className="pixels"/>
<style>{`.sl-bg9{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;isolation:isolate;pointer-events:none}.sl-bg9 *{box-sizing:border-box}

.sl-bg9{background:linear-gradient(#fff6df 0 22%,color-mix(in srgb,var(--color-1,#FCAEFB) 55%,#fff6df) 22% 44%,var(--color-1,#FCAEFB) 44% 62%,var(--color-3,#C481FB) 62%)}
.sl-bg9 .sun{position:absolute;left:62%;top:14%;width:84px;height:84px;background:#fff9d5;clip-path:polygon(25% 0,75% 0,75% 10%,90% 10%,90% 25%,100% 25%,100% 75%,90% 75%,90% 90%,75% 90%,75% 100%,25% 100%,25% 90%,10% 90%,10% 75%,0 75%,0 25%,10% 25%,10% 10%,25% 10%)}
.sl-bg9 .terrace{position:absolute;left:-15%;width:140%;height:50%;bottom:-15%;background:var(--color-5,#5A1FFB);clip-path:polygon(0 55%,15% 55%,15% 40%,30% 40%,30% 25%,45% 25%,45% 40%,65% 40%,65% 10%,80% 10%,80% 25%,100% 25%,100% 100%,0 100%);animation:sl-bg9-cloud calc(5s / var(--motion-speed)) linear infinite alternate}
.sl-bg9 .t1{bottom:6%;opacity:.28;background:var(--color-4,#A54BF8)}.sl-bg9 .t2{bottom:-8%;opacity:.6;transform:scaleX(-1);animation-delay:calc(-8s / var(--motion-speed))}.sl-bg9 .t3{bottom:-24%}
.sl-bg9 .pixels{position:absolute;inset:0;background-image:radial-gradient(var(--color-6,#2A1450) .8px,transparent 1px);background-size:4px 4px;opacity:.2;mix-blend-mode:multiply}
@keyframes sl-bg9-cloud{to{translate:18% 0}}

.sl-bg9[data-paused="true"],.sl-bg9[data-paused="true"]::before,.sl-bg9[data-paused="true"]::after,.sl-bg9[data-paused="true"] *,.sl-bg9[data-paused="true"] *::before,.sl-bg9[data-paused="true"] *::after{animation-play-state:paused!important}.sl-bg9 .pixels{opacity:.09;background-size:5px 5px} .sl-bg9 .sun{width:clamp(42px,18%,84px);height:auto;aspect-ratio:1} .sl-bg9 .t1{opacity:.35}
@media(prefers-reduced-motion:reduce){.sl-bg9,.sl-bg9::before,.sl-bg9::after,.sl-bg9 *,.sl-bg9 *::before,.sl-bg9 *::after{animation:none!important;transition:none!important}}@media(prefers-reduced-motion:reduce){.ui-bg-09,.ui-bg-09::before,.ui-bg-09::after,.ui-bg-09 *,.ui-bg-09 *::before,.ui-bg-09 *::after{animation:none!important;transition:none!important}}
.ui-bg-09 .terrace{filter:opacity(clamp(0,calc(var(--bg-intensity) * .8),1))}
`}</style></div>;
}
