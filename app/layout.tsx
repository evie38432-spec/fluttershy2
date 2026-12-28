import type { ReactNode } from 'react';
import { Inter, Newsreader, Space_Mono, VT323 } from 'next/font/google';
import { extraFontClasses } from '@/lib/fonts';
import { PlayerProvider } from '@/components/player/PlayerProvider';
import MobileFrame from '@/components/shell/MobileFrame';
import { ToastProvider } from '@/components/shell/Toast';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { ProfileProvider } from '@/components/profile/ProfileProvider';
import { RoomProvider } from '@/components/room/RoomProvider';
import { ShelfProvider } from '@/components/shelves/ShelfProvider';
import '@/styles/tokens.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const serif = Newsreader({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-serif' });
const mono = Space_Mono({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-mono' });
const pixel = VT323({ subsets: ['latin'], weight: '400', variable: '--font-pixel' });

export const metadata = { title: 'fluttershy' };
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={[inter, serif, mono, pixel].map(f => f.variable).join(' ') + ' ' + extraFontClasses}>
      <body>
        <ThemeProvider><ToastProvider><PlayerProvider><ShelfProvider><RoomProvider><ProfileProvider><MobileFrame>{children}</MobileFrame></ProfileProvider></RoomProvider></ShelfProvider></PlayerProvider></ToastProvider></ThemeProvider>
      </body>
    </html>
  );
}
