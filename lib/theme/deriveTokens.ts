type RGB = [number, number, number];
const toRgb = (hex: string): RGB => {
  const c = hex.replace('#', '');
  const n = parseInt(c.length === 3 ? [...c].map(x => x + x).join('') : c, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const shift = (rgb: RGB, by: number) =>
  `rgb(${rgb.map(v => Math.max(0, Math.min(255, v + by))).join(', ')})`;

export function deriveTokens(hex: string): Record<string, string> {
  const rgb = toRgb(hex);
  const dark = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255 < 0.5;
  const [app, paperDark, card, line] = dark ? [-10, 14, 22, 38] : [-12, -10, 8, -22];
  return {
    '--bg-paper': hex,
    '--banner-rgb': rgb.join(', '),
    '--bg-app': shift(rgb, app),
    '--bg-paper-dark': shift(rgb, paperDark),
    '--bg-card': shift(rgb, card),
    '--border-hairline': shift(rgb, line),
    '--text-ink': dark ? '#F5F0EB' : '#1C1917',
    '--text-muted': dark ? '#B4ACA4' : '#6E6762',
    '--accent-soft': dark ? 'rgba(232,164,174,.22)' : 'rgba(157,78,91,.12)',
    '--accent-ink': dark ? '#F2B8C1' : '#9D4E5B',
  };
}
