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

export default function Background20({ palette = '青', speed = 1, intensity = 1, paused = false } = {}){
  const colors = SL_BG_PALETTES[palette] || SL_BG_PALETTES['青'];
  const backgroundStyle = {
    ...Object.fromEntries(colors.map((color, index) => [`--color-${index + 1}`, color])),
    '--motion-speed': Number.isFinite(speed) ? Math.min(4, Math.max(.1, speed)) : 1,
    '--bg-intensity': Number.isFinite(intensity) ? Math.min(1.6, Math.max(.4, intensity)) : 1,
  };

return <div className="ui-bg-20 sl-bg20" aria-hidden="true" data-paused={paused} style={backgroundStyle}><div className="pleats"/><div className="weave"/><div className="sweep"/>
<style>{`.sl-bg20{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;isolation:isolate;pointer-events:none}.sl-bg20 *{box-sizing:border-box}

.sl-bg20{background:color-mix(in srgb,var(--color-3,#C481FB) 55%,#e9f9ff)}
.sl-bg20 .pleats{position:absolute;inset:-40%;transform:rotate(-32deg);background:repeating-linear-gradient(90deg,var(--color-1,#FCAEFB) 0 24px,#ffffffcc 25px,transparent 27px 72px,var(--color-4,#A54BF8) 73px 74px,transparent 76px 100px),linear-gradient(90deg,#fff8,transparent)}
.sl-bg20 .weave{position:absolute;inset:0;background:repeating-linear-gradient(30deg,#fff2 0 1px,transparent 1px 4px);opacity:.6}
.sl-bg20 .sweep{position:absolute;inset:-100%;background:linear-gradient(125deg,transparent 43%,#ffffffb3 49%,white 50%,#ffffff70 51%,transparent 57%);mix-blend-mode:soft-light;animation:sl-bg20-sweep calc(5s / var(--motion-speed)) ease-in-out infinite}
@keyframes sl-bg20-sweep{0%,15%{transform:translateX(-35%)}80%,100%{transform:translateX(35%)}}

.sl-bg20[data-paused="true"],.sl-bg20[data-paused="true"]::before,.sl-bg20[data-paused="true"]::after,.sl-bg20[data-paused="true"] *,.sl-bg20[data-paused="true"] *::before,.sl-bg20[data-paused="true"] *::after{animation-play-state:paused!important}.sl-bg20 .weave{opacity:.35} .sl-bg20 .sweep{opacity:.6} .sl-bg20 .pleats{box-shadow:inset 0 0 80px #ffffff20}
@media(prefers-reduced-motion:reduce){.sl-bg20 .sweep{display:none}}
@media(prefers-reduced-motion:reduce){.sl-bg20,.sl-bg20::before,.sl-bg20::after,.sl-bg20 *,.sl-bg20 *::before,.sl-bg20 *::after{animation:none!important;transition:none!important}}@media(prefers-reduced-motion:reduce){.ui-bg-20,.ui-bg-20::before,.ui-bg-20::after,.ui-bg-20 *,.ui-bg-20 *::before,.ui-bg-20 *::after{animation:none!important;transition:none!important}}
.ui-bg-20 .sweep,.ui-bg-20 .pleats{opacity:clamp(0,calc(var(--bg-intensity) * .8),1)}
`}</style></div>;
}
