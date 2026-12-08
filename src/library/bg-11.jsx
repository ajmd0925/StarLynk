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

export default function Background11({ palette = '墨', speed = 1, intensity = 1, paused = false } = {}){
  const colors = SL_BG_PALETTES[palette] || SL_BG_PALETTES['墨'];
  const backgroundStyle = {
    ...Object.fromEntries(colors.map((color, index) => [`--color-${index + 1}`, color])),
    '--motion-speed': Number.isFinite(speed) ? Math.min(4, Math.max(.1, speed)) : 1,
    '--bg-intensity': Number.isFinite(intensity) ? Math.min(1.6, Math.max(.4, intensity)) : 1,
  };

return <div className="ui-bg-11 sl-bg11" aria-hidden="true" data-paused={paused} style={backgroundStyle}>{Array.from({length:21},(_,i)=>{const row=Math.floor(i/7),col=i%7;return <i key={i} style={{left:`${col*17-10+(row%2)*8}%`,bottom:`${row*24-17}%`,width:`${24+(i*7)%12}%`,'--ball':`var(--color-${i%5+1},#C481FB)`,'--delay':`${-i*.7}s`}}/>;})}
<style>{`.sl-bg11{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;isolation:isolate;pointer-events:none}.sl-bg11 *{box-sizing:border-box}

.sl-bg11{background:linear-gradient(145deg,#fffaf0,color-mix(in srgb,var(--color-1,#FCAEFB) 20%,white))}
.sl-bg11 i{position:absolute;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 31% 26%,#ffffffe6,transparent 23%),radial-gradient(circle at 35% 30%,var(--ball) 25%,color-mix(in srgb,var(--ball) 75%,var(--color-6,#2A1450)) 90%);box-shadow:inset -4px -7px 10px #2a145029,0 7px 10px #2a14501f;animation:sl-bg11-squish calc(5s / var(--motion-speed)) ease-in-out infinite alternate;animation-delay:calc(var(--delay) / var(--motion-speed))}
@keyframes sl-bg11-squish{to{transform:translateY(-30px) rotate(12deg) scale(1.08,.92)}}

.sl-bg11[data-paused="true"],.sl-bg11[data-paused="true"]::before,.sl-bg11[data-paused="true"]::after,.sl-bg11[data-paused="true"] *,.sl-bg11[data-paused="true"] *::before,.sl-bg11[data-paused="true"] *::after{animation-play-state:paused!important}.sl-bg11 i{box-shadow:inset -4px -7px 12px #2a145025,0 5px 8px #2a145018;transform-origin:center bottom}
@media(prefers-reduced-motion:reduce){.sl-bg11,.sl-bg11::before,.sl-bg11::after,.sl-bg11 *,.sl-bg11 *::before,.sl-bg11 *::after{animation:none!important;transition:none!important}}@media(prefers-reduced-motion:reduce){.ui-bg-11,.ui-bg-11::before,.ui-bg-11::after,.ui-bg-11 *,.ui-bg-11 *::before,.ui-bg-11 *::after{animation:none!important;transition:none!important}}
.ui-bg-11 i{opacity:clamp(0,calc(var(--bg-intensity) * .8),1)}
`}</style></div>;
}
