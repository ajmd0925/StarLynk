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

export default function Background10({ palette = '绿', speed = 1, intensity = 1, paused = false } = {}){
  const colors = SL_BG_PALETTES[palette] || SL_BG_PALETTES['绿'];
  const backgroundStyle = {
    ...Object.fromEntries(colors.map((color, index) => [`--color-${index + 1}`, color])),
    '--motion-speed': Number.isFinite(speed) ? Math.min(4, Math.max(.1, speed)) : 1,
    '--bg-intensity': Number.isFinite(intensity) ? Math.min(1.6, Math.max(.4, intensity)) : 1,
  };

return <div className="ui-bg-10 sl-bg10" aria-hidden="true" data-paused={paused} style={backgroundStyle}><div className="folds">{Array.from({length:7},(_,i)=><i key={i} style={{'--i':i,'--paint':`var(--color-${i%6+1},#C481FB)`}}/>)}</div>
<style>{`.sl-bg10{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;isolation:isolate;pointer-events:none}.sl-bg10 *{box-sizing:border-box}

.sl-bg10{background:#fff8f0}
.sl-bg10 .folds{position:absolute;inset:-45% -35%;transform:rotate(-32deg)}
.sl-bg10 i{position:absolute;left:calc(var(--i)*8% - 9%);top:calc(var(--i)*6% - 4%);width:105%;height:125%;border-radius:45% 45% 0 0;border:23px solid var(--paint);box-shadow:inset 3px 4px 12px #fff9,0 -4px 12px #34205012;animation:sl-bg10-bend calc(5s / var(--motion-speed)) ease-in-out infinite alternate;animation-delay:calc(var(--i)*-.9s / var(--motion-speed))}
@keyframes sl-bg10-bend{to{transform:translate(8%,-10%);border-radius:65% 30% 0 0}}

.sl-bg10[data-paused="true"],.sl-bg10[data-paused="true"]::before,.sl-bg10[data-paused="true"]::after,.sl-bg10[data-paused="true"] *,.sl-bg10[data-paused="true"] *::before,.sl-bg10[data-paused="true"] *::after{animation-play-state:paused!important}.sl-bg10 i{border-width:18px;box-shadow:inset 2px 3px 8px #fff8,0 -3px 8px #34205015}
@media(prefers-reduced-motion:reduce){.sl-bg10,.sl-bg10::before,.sl-bg10::after,.sl-bg10 *,.sl-bg10 *::before,.sl-bg10 *::after{animation:none!important;transition:none!important}}@media(prefers-reduced-motion:reduce){.ui-bg-10,.ui-bg-10::before,.ui-bg-10::after,.ui-bg-10 *,.ui-bg-10 *::before,.ui-bg-10 *::after{animation:none!important;transition:none!important}}
.ui-bg-10 .folds{opacity:clamp(0,calc(var(--bg-intensity) * .8),1)}
`}</style></div>;
}
