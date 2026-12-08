// Each palette stays inside its own preview; page schemes never overwrite it.
export const backgroundPalettes = [
  { label: '紫', colors: ['#FCAEFB', '#E86AFD', '#C481FB', '#A54BF8', '#5A1FFB', '#430FC9'] },
  { label: '青', colors: ['#BDF5FA', '#64E0E8', '#59BFD4', '#268DA9', '#17617E', '#123F59'] },
  { label: '暖', colors: ['#FFE4B8', '#FFBC86', '#F69685', '#D96E69', '#A54259', '#6F2E48'] },
  { label: '绿', colors: ['#E0F2BF', '#B8DF8A', '#80BF9A', '#4A9B7D', '#286959', '#18483F'] },
  { label: '墨', colors: ['#B6C4D3', '#8296B0', '#586E8A', '#3D4C64', '#202B3E', '#111B2D'] },
  { label: '银', colors: ['#F5F5F1', '#DFE4E6', '#BDC8CE', '#98A9B4', '#647986', '#405361'] },
];

export function paletteCssVars(colors) {
  return Object.fromEntries(colors.map((color, index) => [`--color-${index + 1}`, color]));
}
