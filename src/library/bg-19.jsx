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

export default function Background19({ palette = '紫', speed = 1, intensity = 1, paused = false } = {}){
  const colors = SL_BG_PALETTES[palette] || SL_BG_PALETTES['紫'];
  const backgroundStyle = {
    ...Object.fromEntries(colors.map((color, index) => [`--color-${index + 1}`, color])),
    '--motion-speed': Number.isFinite(speed) ? Math.min(4, Math.max(.1, speed)) : 1,
    '--bg-intensity': Number.isFinite(intensity) ? Math.min(1.6, Math.max(.4, intensity)) : 1,
  };

return <div className="ui-bg-19 sl-bg19" aria-hidden="true" data-paused={paused} style={backgroundStyle}><div className="pond first">{Array.from({length:9},(_,i)=><i key={i} style={{'--i':i}}/>)}</div><div className="pond second">{Array.from({length:8},(_,i)=><i key={i} style={{'--i':i}}/>)}</div>
<style>{`.sl-bg19{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;isolation:isolate;pointer-events:none}.sl-bg19 *{box-sizing:border-box}

.sl-bg19{background:linear-gradient(130deg,#f1fffc,color-mix(in srgb,var(--color-1,#FCAEFB) 25%,#edf6ff))}
.sl-bg19 .pond{position:absolute;left:-38%;top:-30%;width:120%;height:140%;transform:rotate(-25deg);animation:sl-bg19-drift calc(5s / var(--motion-speed)) ease-in-out infinite alternate}
.sl-bg19 .second{left:40%;top:25%;width:105%;height:100%;animation-delay:calc(-7s / var(--motion-speed))}
.sl-bg19 i{position:absolute;inset:calc(var(--i)*5%);border:1.5px solid color-mix(in srgb,var(--color-4,#A54BF8) 40%,white);border-radius:50%;box-shadow:0 2px 0 #ffffffdf,inset 0 3px 4px color-mix(in srgb,var(--color-5,#5A1FFB) 12%,transparent);opacity:.8}
@keyframes sl-bg19-drift{to{translate:12% 9%;scale:1.16}}

.sl-bg19[data-paused="true"],.sl-bg19[data-paused="true"]::before,.sl-bg19[data-paused="true"]::after,.sl-bg19[data-paused="true"] *,.sl-bg19[data-paused="true"] *::before,.sl-bg19[data-paused="true"] *::after{animation-play-state:paused!important}.sl-bg19 i{border-width:1px;box-shadow:0 1px 0 #ffffffc0,inset 0 2px 3px color-mix(in srgb,var(--color-5,#5A1FFB) 10%,transparent);opacity:.75} .sl-bg19 .second{opacity:.8}
@media(prefers-reduced-motion:reduce){.sl-bg19,.sl-bg19::before,.sl-bg19::after,.sl-bg19 *,.sl-bg19 *::before,.sl-bg19 *::after{animation:none!important;transition:none!important}}@media(prefers-reduced-motion:reduce){.ui-bg-19,.ui-bg-19::before,.ui-bg-19::after,.ui-bg-19 *,.ui-bg-19 *::before,.ui-bg-19 *::after{animation:none!important;transition:none!important}}
.ui-bg-19 .pond{filter:opacity(clamp(0,calc(var(--bg-intensity) * .8),1))}
`}</style></div>;
}
