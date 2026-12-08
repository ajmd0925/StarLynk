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

export default function Background15({ palette = '暖', speed = 1, intensity = 1, paused = false } = {}){
  const colors = SL_BG_PALETTES[palette] || SL_BG_PALETTES['暖'];
  const backgroundStyle = {
    ...Object.fromEntries(colors.map((color, index) => [`--color-${index + 1}`, color])),
    '--motion-speed': Number.isFinite(speed) ? Math.min(4, Math.max(.1, speed)) : 1,
    '--bg-intensity': Number.isFinite(intensity) ? Math.min(1.6, Math.max(.4, intensity)) : 1,
  };

return <div className="ui-bg-15 sl-bg15" aria-hidden="true" data-paused={paused} style={backgroundStyle}>{Array.from({length:12},(_,i)=><i key={i} style={{left:`${(i*31)%115-10}%`,top:`${(i*47)%115-10}%`,width:`${22+i%3*9}%`,'--turn':`${i*37}deg`,'--delay':`${-i*.8}s`,'--tint':`var(--color-${i%5+1},#C481FB)`}}><b/></i>)}
<style>{`.sl-bg15{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;isolation:isolate;pointer-events:none}.sl-bg15 *{box-sizing:border-box}

.sl-bg15{background:radial-gradient(ellipse at 25% 20%,white,transparent 65%),linear-gradient(145deg,#edfaff,color-mix(in srgb,var(--color-1,#FCAEFB) 38%,white))}
.sl-bg15 i{position:absolute;aspect-ratio:.9;filter:drop-shadow(6px 8px 5px #2a14501a);transform:rotate(var(--turn));animation:sl-bg15-wing calc(5s / var(--motion-speed)) ease-in-out infinite alternate;animation-delay:calc(var(--delay) / var(--motion-speed))}
.sl-bg15 i::before,.sl-bg15 b{content:'';position:absolute;inset:0;clip-path:polygon(50% 0,100% 100%,0 68%);background:linear-gradient(115deg,#ffffffea 10%,var(--tint),#ffffffb8);opacity:.8}
.sl-bg15 b{clip-path:polygon(50% 0,53% 69%,100% 100%);background:linear-gradient(160deg,white,var(--tint));opacity:.65}
@keyframes sl-bg15-wing{to{translate:28px -42px;rotate:24deg}}

.sl-bg15[data-paused="true"],.sl-bg15[data-paused="true"]::before,.sl-bg15[data-paused="true"]::after,.sl-bg15[data-paused="true"] *,.sl-bg15[data-paused="true"] *::before,.sl-bg15[data-paused="true"] *::after{animation-play-state:paused!important}.sl-bg15 i{filter:drop-shadow(4px 6px 4px #2a145018)} .sl-bg15 i::before{opacity:.72} .sl-bg15 b{opacity:.85}
@media(prefers-reduced-motion:reduce){.sl-bg15,.sl-bg15::before,.sl-bg15::after,.sl-bg15 *,.sl-bg15 *::before,.sl-bg15 *::after{animation:none!important;transition:none!important}}@media(prefers-reduced-motion:reduce){.ui-bg-15,.ui-bg-15::before,.ui-bg-15::after,.ui-bg-15 *,.ui-bg-15 *::before,.ui-bg-15 *::after{animation:none!important;transition:none!important}}
.ui-bg-15 i{opacity:clamp(0,calc(var(--bg-intensity) * .8),1)}
`}</style></div>;
}
