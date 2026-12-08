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

export default function Background6({ palette = '银', speed = 1, intensity = 1, paused = false } = {}){
  const colors = SL_BG_PALETTES[palette] || SL_BG_PALETTES['银'];
  const backgroundStyle = {
    ...Object.fromEntries(colors.map((color, index) => [`--color-${index + 1}`, color])),
    '--motion-speed': Number.isFinite(speed) ? Math.min(4, Math.max(.1, speed)) : 1,
    '--bg-intensity': Number.isFinite(intensity) ? Math.min(1.6, Math.max(.4, intensity)) : 1,
  };

return <div className="ui-bg-06 sl-bg6" aria-hidden="true" data-paused={paused} style={backgroundStyle}>
<div className="sky"/><div className="curtain a"/><div className="curtain b"/><div className="curtain c"/><div className="horizon"/>

<style>{`.sl-bg6{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;isolation:isolate;pointer-events:none}.sl-bg6 *{box-sizing:border-box}

.sl-bg6{background:color-mix(in srgb,var(--color-1,#FCAEFB) 24%,#effcff)}
.sl-bg6 .sky{position:absolute;inset:0;background:radial-gradient(ellipse at 70% 10%,white,transparent 60%),linear-gradient(175deg,transparent 45%,color-mix(in srgb,var(--color-5,#5A1FFB) 48%,#e6f7ff))}
.sl-bg6 .curtain{position:absolute;left:-20%;top:12%;width:140%;height:53%;border-radius:48% 52% 35% 65%;background:repeating-linear-gradient(94deg,transparent 0 8px,#ffffff75 9px 10px,transparent 12px 22px),linear-gradient(0deg,transparent,var(--color-3,#C481FB) 62%,#ffffffdd);filter:blur(2px);mask-image:linear-gradient(transparent,#000 35% 76%,transparent);transform:rotate(-14deg) skewX(-20deg);animation:sl-bg6-flow calc(4.5s / var(--motion-speed)) ease-in-out infinite alternate}
.sl-bg6 .b{top:28%;left:-10%;opacity:.75;background:repeating-linear-gradient(89deg,transparent 0 13px,#ffffff90 14px 16px,transparent 18px 25px),linear-gradient(0deg,transparent,var(--color-2,#E86AFD),#fff);animation-delay:calc(-2s / var(--motion-speed));animation-duration:calc(5s / var(--motion-speed));transform:rotate(10deg) skewX(28deg)}
.sl-bg6 .c{top:48%;height:28%;opacity:.55;animation-delay:calc(-3s / var(--motion-speed));background:linear-gradient(0deg,transparent,var(--color-1,#FCAEFB),white)}
.sl-bg6 .horizon{position:absolute;inset:78% 0 0;background:linear-gradient(transparent,#ffffff99)}
@keyframes sl-bg6-flow{to{transform:translate(12%,-15%) rotate(-5deg) skewX(15deg) scaleY(1.25)}}

.sl-bg6[data-paused="true"],.sl-bg6[data-paused="true"]::before,.sl-bg6[data-paused="true"]::after,.sl-bg6[data-paused="true"] *,.sl-bg6[data-paused="true"] *::before,.sl-bg6[data-paused="true"] *::after{animation-play-state:paused!important}@media(prefers-reduced-motion:reduce){.sl-bg6,.sl-bg6::before,.sl-bg6::after,.sl-bg6 *,.sl-bg6 *::before,.sl-bg6 *::after{animation:none!important;transition:none!important}}@media(prefers-reduced-motion:reduce){.ui-bg-06,.ui-bg-06::before,.ui-bg-06::after,.ui-bg-06 *,.ui-bg-06 *::before,.ui-bg-06 *::after{animation:none!important;transition:none!important}}
.ui-bg-06 .curtain{filter:blur(2px) brightness(var(--bg-intensity))}
`}</style></div>;
}
