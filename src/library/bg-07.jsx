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

export default function Background7({ palette = '紫', speed = 1, intensity = 1, paused = false } = {}){
  const colors = SL_BG_PALETTES[palette] || SL_BG_PALETTES['紫'];
  const backgroundStyle = {
    ...Object.fromEntries(colors.map((color, index) => [`--color-${index + 1}`, color])),
    '--motion-speed': Number.isFinite(speed) ? Math.min(4, Math.max(.1, speed)) : 1,
    '--bg-intensity': Number.isFinite(intensity) ? Math.min(1.6, Math.max(.4, intensity)) : 1,
  };

return <div className="ui-bg-07 sl-bg7" aria-hidden="true" data-paused={paused} style={backgroundStyle}><div className="ceiling"/>{Array.from({length:9},(_,i)=><i key={i} style={{'--i':i,'--duration':`calc(${3+i%4*.5}s / var(--motion-speed))`}}/>)}<div className="floor"/>
<style>{`.sl-bg7{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;isolation:isolate;pointer-events:none}.sl-bg7 *{box-sizing:border-box}

.sl-bg7{background:linear-gradient(130deg,#fff,var(--color-1,#FCAEFB) 55%,color-mix(in srgb,var(--color-3,#C481FB) 65%,white))}
.sl-bg7 .ceiling{position:absolute;inset:0;background:linear-gradient(110deg,transparent 45%,#fff9 46% 48%,transparent 49%);opacity:.8}
.sl-bg7 i{position:absolute;top:-35%;bottom:-35%;left:calc(var(--i)*13% - 15%);width:9%;transform:rotate(23deg);background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--color-5,#5A1FFB) 35%,transparent) 30%,#ffffffdf 51%,var(--color-2,#E86AFD) 55%,transparent);filter:blur(.4px);opacity:.4;animation:sl-bg7-ray var(--duration) ease-in-out infinite alternate;animation-delay:calc(var(--i)*-1.7s / var(--motion-speed))}
.sl-bg7 .floor{position:absolute;inset:65% 0 0;background:linear-gradient(transparent,#ffffffad);backdrop-filter:blur(1px)}
@keyframes sl-bg7-ray{to{transform:translateX(140px) rotate(8deg);opacity:.95}}

.sl-bg7[data-paused="true"],.sl-bg7[data-paused="true"]::before,.sl-bg7[data-paused="true"]::after,.sl-bg7[data-paused="true"] *,.sl-bg7[data-paused="true"] *::before,.sl-bg7[data-paused="true"] *::after{animation-play-state:paused!important}.sl-bg7 .floor{inset:72% 0 0;background:linear-gradient(transparent,#ffffff85)} .sl-bg7 .ceiling{opacity:.55} .sl-bg7 i{filter:none}
@media(prefers-reduced-motion:reduce){.sl-bg7,.sl-bg7::before,.sl-bg7::after,.sl-bg7 *,.sl-bg7 *::before,.sl-bg7 *::after{animation:none!important;transition:none!important}}@media(prefers-reduced-motion:reduce){.ui-bg-07,.ui-bg-07::before,.ui-bg-07::after,.ui-bg-07 *,.ui-bg-07 *::before,.ui-bg-07 *::after{animation:none!important;transition:none!important}}
.ui-bg-07 i{filter:opacity(clamp(0,calc(var(--bg-intensity) * .8),1))}
`}</style></div>;
}
