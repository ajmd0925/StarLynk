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

export default function Background18({ palette = '银', speed = 1, intensity = 1, paused = false } = {}){
  const colors = SL_BG_PALETTES[palette] || SL_BG_PALETTES['银'];
  const backgroundStyle = {
    ...Object.fromEntries(colors.map((color, index) => [`--color-${index + 1}`, color])),
    '--motion-speed': Number.isFinite(speed) ? Math.min(4, Math.max(.1, speed)) : 1,
    '--bg-intensity': Number.isFinite(intensity) ? Math.min(1.6, Math.max(.4, intensity)) : 1,
  };

return <div className="ui-bg-18 sl-bg18" aria-hidden="true" data-paused={paused} style={backgroundStyle}><div className="orbital">{Array.from({length:4},(_,i)=><div key={i} className="orbit" style={{'--i':i,'--r':`${i*27-38}deg`}}><i style={{'--orb':`var(--color-${i+1},#C481FB)`}}/></div>)}<b className="core"/></div>
<style>{`.sl-bg18{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;isolation:isolate;pointer-events:none}.sl-bg18 *{box-sizing:border-box}

.sl-bg18{background:linear-gradient(125deg,#fff9eb,color-mix(in srgb,var(--color-1,#FCAEFB) 28%,#eaf8ff))}
.sl-bg18 .orbital{position:absolute;width:78%;height:60%;left:11%;top:20%;perspective:600px}
.sl-bg18 .orbit{position:absolute;inset:8% -5%;border:1px solid color-mix(in srgb,var(--color-5,#5A1FFB) 32%,transparent);border-radius:50%;transform:rotate(var(--r));box-shadow:0 1px 0 white;animation:sl-bg18-orbit calc(5s / var(--motion-speed)) ease-in-out infinite alternate;animation-delay:calc(var(--i)*-4s / var(--motion-speed))}
.sl-bg18 i{position:absolute;left:calc(5% + var(--i)*16%);top:-10px;width:calc(24px + var(--i)*7px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 30% 25%,white,var(--orb) 55%,color-mix(in srgb,var(--color-5,#5A1FFB) 50%,var(--orb)));box-shadow:3px 7px 10px #2a145015}
.sl-bg18 .core{position:absolute;left:40%;top:20%;width:65px;height:65px;border-radius:50%;background:radial-gradient(circle at 30% 25%,white,var(--color-3,#C481FB));box-shadow:inset -6px -8px 13px #ffffff60,6px 12px 20px #2a145015}
@keyframes sl-bg18-orbit{to{rotate:65deg;translate:0 -20px}}

.sl-bg18[data-paused="true"],.sl-bg18[data-paused="true"]::before,.sl-bg18[data-paused="true"]::after,.sl-bg18[data-paused="true"] *,.sl-bg18[data-paused="true"] *::before,.sl-bg18[data-paused="true"] *::after{animation-play-state:paused!important}.sl-bg18 .orbital{width:84%;left:8%;height:64%;top:18%} .sl-bg18 .core{width:clamp(36px,18%,65px);height:auto;aspect-ratio:1} .sl-bg18 .orbit{border-color:color-mix(in srgb,var(--color-5,#5A1FFB) 40%,transparent)}
@media(prefers-reduced-motion:reduce){.sl-bg18,.sl-bg18::before,.sl-bg18::after,.sl-bg18 *,.sl-bg18 *::before,.sl-bg18 *::after{animation:none!important;transition:none!important}}@media(prefers-reduced-motion:reduce){.ui-bg-18,.ui-bg-18::before,.ui-bg-18::after,.ui-bg-18 *,.ui-bg-18 *::before,.ui-bg-18 *::after{animation:none!important;transition:none!important}}
.ui-bg-18 .orbital{opacity:clamp(0,calc(var(--bg-intensity) * .8),1)}
`}</style></div>;
}
