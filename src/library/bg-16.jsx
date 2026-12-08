// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useId } from 'react';

// Local palettes keep this file independently exportable.
const SL_BG_PALETTES = {
  '紫': ['#FCAEFB', '#E86AFD', '#C481FB', '#A54BF8', '#5A1FFB', '#430FC9'],
  '青': ['#BDF5FA', '#64E0E8', '#59BFD4', '#268DA9', '#17617E', '#123F59'],
  '暖': ['#FFE4B8', '#FFBC86', '#F69685', '#D96E69', '#A54259', '#6F2E48'],
  '绿': ['#E0F2BF', '#B8DF8A', '#80BF9A', '#4A9B7D', '#286959', '#18483F'],
  '墨': ['#B6C4D3', '#8296B0', '#586E8A', '#3D4C64', '#202B3E', '#111B2D'],
  '银': ['#F5F5F1', '#DFE4E6', '#BDC8CE', '#98A9B4', '#647986', '#405361'],
};

export default function Background16({ palette = '绿', speed = 1, intensity = 1, paused = false } = {}){
  const colors = SL_BG_PALETTES[palette] || SL_BG_PALETTES['绿'];
  const backgroundStyle = {
    ...Object.fromEntries(colors.map((color, index) => [`--color-${index + 1}`, color])),
    '--motion-speed': Number.isFinite(speed) ? Math.min(4, Math.max(.1, speed)) : 1,
    '--bg-intensity': Number.isFinite(intensity) ? Math.min(1.6, Math.max(.4, intensity)) : 1,
  };

const grain='sl-nebula-'+useId().replaceAll(':','');
return <div className="ui-bg-16 sl-bg16" aria-hidden="true" data-paused={paused} style={backgroundStyle}><div className="nebula"/><svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice"><defs><filter id={grain}><feTurbulence type="fractalNoise" baseFrequency=".64" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter></defs><g className="wisps">{Array.from({length:18},(_,i)=><path key={i} d={`M -60 ${220+i*7} C 70 ${-80+i*13},160 ${370-i*4},290 ${60+i*6} S 390 ${30+i*9},470 ${-20+i*12}`} style={{'--i':i}}/>)}</g><rect width="400" height="280" filter={`url(#${grain})`} opacity=".13"/></svg>
<style>{`.sl-bg16{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;isolation:isolate;pointer-events:none}.sl-bg16 *{box-sizing:border-box}

.sl-bg16{background:linear-gradient(125deg,#fffbee 0%,color-mix(in srgb,var(--color-1,#FCAEFB) 32%,white) 55%,#f1fbff)}
.sl-bg16 .nebula{position:absolute;inset:12% -15% -20%;background:radial-gradient(ellipse at 76% 26%,color-mix(in srgb,var(--color-2,#E86AFD) 24%,transparent),transparent 42%),radial-gradient(ellipse at 35% 65%,color-mix(in srgb,var(--color-3,#C481FB) 28%,transparent),transparent 38%);filter:blur(13px);transform:rotate(-20deg)}
.sl-bg16 svg{position:absolute;width:100%;height:100%}.sl-bg16 path{fill:none;stroke:var(--color-3,#C481FB);stroke-width:5;opacity:.3}.sl-bg16 path:nth-child(3n){stroke:var(--color-5,#5A1FFB);stroke-width:2;opacity:.5}.sl-bg16 path:nth-child(4n){stroke:white;stroke-width:7;opacity:.8}
.sl-bg16 .wisps{transform-origin:center;animation:sl-bg16-silk calc(5s / var(--motion-speed)) ease-in-out infinite alternate}
@keyframes sl-bg16-silk{to{transform:translate(-30px,-20px) rotate(10deg) scale(1.15)}}

.sl-bg16[data-paused="true"],.sl-bg16[data-paused="true"]::before,.sl-bg16[data-paused="true"]::after,.sl-bg16[data-paused="true"] *,.sl-bg16[data-paused="true"] *::before,.sl-bg16[data-paused="true"] *::after{animation-play-state:paused!important}.sl-bg16 .nebula{filter:blur(9px);opacity:.85} .sl-bg16 path{stroke-linecap:round;vector-effect:non-scaling-stroke} .sl-bg16 path:nth-child(4n){stroke-width:4;opacity:.65}
@media(prefers-reduced-motion:reduce){.sl-bg16,.sl-bg16::before,.sl-bg16::after,.sl-bg16 *,.sl-bg16 *::before,.sl-bg16 *::after{animation:none!important;transition:none!important}}@media(prefers-reduced-motion:reduce){.ui-bg-16,.ui-bg-16::before,.ui-bg-16::after,.ui-bg-16 *,.ui-bg-16 *::before,.ui-bg-16 *::after{animation:none!important;transition:none!important}}
.ui-bg-16 .wisps,.ui-bg-16 .nebula{opacity:clamp(0,calc(var(--bg-intensity) * .8),1)}
`}</style></div>;
}
