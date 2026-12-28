import { Caveat, Cormorant_Garamond, Fraunces, Gochi_Hand, Pixelify_Sans, Playfair_Display, Reenie_Beanie, Rubik_Glitch, Shadows_Into_Light, Silkscreen, Special_Elite } from 'next/font/google';

// preload: false, so each file downloads only when the font is used.
const playfair = Playfair_Display({ subsets: ['latin'], preload: false, variable: '--f-playfair' });
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['400', '600'], preload: false, variable: '--f-cormorant' });
const fraunces = Fraunces({ subsets: ['latin'], preload: false, variable: '--f-fraunces' });
const caveat = Caveat({ subsets: ['latin'], preload: false, variable: '--f-caveat' });
const shadows = Shadows_Into_Light({ subsets: ['latin'], weight: '400', preload: false, variable: '--f-shadows' });
const gochi = Gochi_Hand({ subsets: ['latin'], weight: '400', preload: false, variable: '--f-gochi' });
const reenie = Reenie_Beanie({ subsets: ['latin'], weight: '400', preload: false, variable: '--f-reenie' });
const silkscreen = Silkscreen({ subsets: ['latin'], weight: '400', preload: false, variable: '--f-silkscreen' });
const pixelify = Pixelify_Sans({ subsets: ['latin'], preload: false, variable: '--f-pixelify' });
const elite = Special_Elite({ subsets: ['latin'], weight: '400', preload: false, variable: '--f-elite' });
const glitch = Rubik_Glitch({ subsets: ['latin'], weight: '400', preload: false, variable: '--f-glitch' });

export const extraFontClasses = [playfair, cormorant, fraunces, caveat, shadows, gochi, reenie, silkscreen, pixelify, elite, glitch].map(f => f.variable).join(' ');
