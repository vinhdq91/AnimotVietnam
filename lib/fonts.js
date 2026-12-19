// All fonts support Vietnamese accents
import { Anton, Cormorant_Garamond, Be_Vietnam_Pro } from 'next/font/google';

const serif = Cormorant_Garamond({
  subsets: ['latin', 'vietnamese'],
  weight: ['500', '600'],
  variable: '--font-serif',
  display: 'swap',
});

const sans = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

// The tall bold letters of the poster parts
const poster = Anton({
  subsets: ['latin', 'vietnamese'],
  weight: '400',
  variable: '--font-poster',
  display: 'swap',
});

export const fontVariables = `${serif.variable} ${sans.variable} ${poster.variable}`;
