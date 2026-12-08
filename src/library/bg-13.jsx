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

export default function Background13({ palette = '紫', speed = 1, intensity = 1, paused = false } = {}){
  const colors = SL_BG_PALETTES[palette] || SL_BG_PALETTES['紫'];
  const backgroundStyle = {
    ...Object.fromEntries(colors.map((color, index) => [`--color-${index + 1}`, color])),
    '--motion-speed': Number.isFinite(speed) ? Math.min(4, Math.max(.1, speed)) : 1,
    '--bg-intensity': Number.isFinite(intensity) ? Math.min(1.6, Math.max(.4, intensity)) : 1,
  };

return <div className="ui-bg-13 sl-bg13" aria-hidden="true" data-paused={paused} style={backgroundStyle}><div className="tiles">{Array.from({length:30},(_,i)=><div key={i} className={i%3===0?'solid':''} style={{'--delay':`${-i*.31}s`}}><i><b/></i></div>)}</div>
<style>{`.sl-bg13{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;isolation:isolate;pointer-events:none}.sl-bg13 *{box-sizing:border-box}

.sl-bg13{background:color-mix(in srgb,var(--color-1,#FCAEFB) 22%,#fffbe5)}
.sl-bg13 .tiles{position:absolute;inset:-20%;display:grid;grid-template-columns:repeat(6,1fr);grid-template-rows:repeat(5,1fr);transform:rotate(-12deg)}
.sl-bg13 .tiles>div{display:grid;place-items:center;border:1px solid color-mix(in srgb,var(--color-5,#5A1FFB) 30%,transparent)}
.sl-bg13 i{display:grid;place-items:center;width:70%;aspect-ratio:1;border:6px solid var(--color-4,#A54BF8);animation:sl-bg13-square calc(5s / var(--motion-speed)) ease-in-out infinite alternate;animation-delay:calc(var(--delay) / var(--motion-speed))}
.sl-bg13 b{width:45%;height:45%;background:var(--color-2,#E86AFD)}.sl-bg13 .solid{background:var(--color-5,#5A1FFB)}.sl-bg13 .solid i{border-color:var(--color-1,#FCAEFB)}.sl-bg13 .solid b{background:#fffbe5}
@keyframes sl-bg13-square{to{transform:rotate(70deg) scale(.6)}}

.sl-bg13[data-paused="true"],.sl-bg13[data-paused="true"]::before,.sl-bg13[data-paused="true"]::after,.sl-bg13[data-paused="true"] *,.sl-bg13[data-paused="true"] *::before,.sl-bg13[data-paused="true"] *::after{animation-play-state:paused!important}.sl-bg13 i{width:64%;border-width:clamp(2px,1.2vw,5px)} .sl-bg13 .tiles>div{overflow:hidden} .sl-bg13 b{border-radius:1px}
@media(prefers-reduced-motion:reduce){.sl-bg13,.sl-bg13::before,.sl-bg13::after,.sl-bg13 *,.sl-bg13 *::before,.sl-bg13 *::after{animation:none!important;transition:none!important}}@media(prefers-reduced-motion:reduce){.ui-bg-13,.ui-bg-13::before,.ui-bg-13::after,.ui-bg-13 *,.ui-bg-13 *::before,.ui-bg-13 *::after{animation:none!important;transition:none!important}}
.ui-bg-13 .tiles i{opacity:clamp(0,calc(var(--bg-intensity) * .8),1)}
`}</style></div>;
}
