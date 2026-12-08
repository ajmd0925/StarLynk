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

export default function Background8({ palette = '青', speed = 1, intensity = 1, paused = false } = {}){
  const colors = SL_BG_PALETTES[palette] || SL_BG_PALETTES['青'];
  const backgroundStyle = {
    ...Object.fromEntries(colors.map((color, index) => [`--color-${index + 1}`, color])),
    '--motion-speed': Number.isFinite(speed) ? Math.min(4, Math.max(.1, speed)) : 1,
    '--bg-intensity': Number.isFinite(intensity) ? Math.min(1.6, Math.max(.4, intensity)) : 1,
  };

return <div className="ui-bg-08 sl-bg8" aria-hidden="true" data-paused={paused} style={backgroundStyle}><div className="dots">{Array.from({length:165},(_,i)=>{const x=i%15,y=Math.floor(i/15);return <i key={i} style={{'--delay':`${-(x*.18+y*.25)}s`,'--size':`${3+Math.round((Math.sin(x*.5+y*.7)+1)*3)}px`}}/>;})}</div>
<style>{`.sl-bg8{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;isolation:isolate;pointer-events:none}.sl-bg8 *{box-sizing:border-box}

.sl-bg8{background:linear-gradient(145deg,#fff,color-mix(in srgb,var(--color-1,#FCAEFB) 18%,#f0fbff))}
.sl-bg8 .dots{position:absolute;inset:-8%;display:grid;grid-template-columns:repeat(15,1fr);grid-template-rows:repeat(11,1fr);align-items:center;justify-items:center;transform:rotate(-8deg)}
.sl-bg8 i{width:var(--size);height:var(--size);border-radius:50%;background:var(--color-5,#5A1FFB);box-shadow:0 0 0 3px color-mix(in srgb,var(--color-3,#C481FB) 10%,transparent);animation:sl-bg8-tide calc(5s / var(--motion-speed)) ease-in-out infinite;animation-delay:calc(var(--delay) / var(--motion-speed));opacity:.65}
@keyframes sl-bg8-tide{50%{transform:translateY(-24px) scale(.35);opacity:.2;background:var(--color-2,#E86AFD)}}

.sl-bg8[data-paused="true"],.sl-bg8[data-paused="true"]::before,.sl-bg8[data-paused="true"]::after,.sl-bg8[data-paused="true"] *,.sl-bg8[data-paused="true"] *::before,.sl-bg8[data-paused="true"] *::after{animation-play-state:paused!important}.sl-bg8 .dots{inset:-12%;gap:2px} .sl-bg8 i{box-shadow:0 0 0 2px color-mix(in srgb,var(--color-3,#C481FB) 12%,transparent)}
@media(prefers-reduced-motion:reduce){.sl-bg8,.sl-bg8::before,.sl-bg8::after,.sl-bg8 *,.sl-bg8 *::before,.sl-bg8 *::after{animation:none!important;transition:none!important}}@media(prefers-reduced-motion:reduce){.ui-bg-08,.ui-bg-08::before,.ui-bg-08::after,.ui-bg-08 *,.ui-bg-08 *::before,.ui-bg-08 *::after{animation:none!important;transition:none!important}}
.ui-bg-08 .dots{opacity:clamp(0,calc(var(--bg-intensity) * .8),1)}
`}</style></div>;
}
