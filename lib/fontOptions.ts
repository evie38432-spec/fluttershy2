export const fontOptions: Record<string, string> = {
  Newsreader: '--font-serif', Inter: '--font-inter', 'Space Mono': '--font-mono', VT323: '--font-pixel',
  'Playfair Display': '--f-playfair', 'Cormorant Garamond': '--f-cormorant', Fraunces: '--f-fraunces',
  Caveat: '--f-caveat', 'Shadows Into Light': '--f-shadows', 'Gochi Hand': '--f-gochi', 'Reenie Beanie': '--f-reenie',
  Silkscreen: '--f-silkscreen', 'Pixelify Sans': '--f-pixelify', 'Special Elite': '--f-elite', 'Rubik Glitch': '--f-glitch',
};
export const fontFamily = (name = 'Newsreader') => `var(${fontOptions[name]}), serif`;
