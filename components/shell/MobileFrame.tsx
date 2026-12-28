import type { ReactNode } from 'react';
import MiniPlayer from '@/components/player/MiniPlayer';
import BottomNav from './BottomNav';
import s from './MobileFrame.module.css';

export default function MobileFrame({ children }: { children: ReactNode }) {
  return (
    <div id="app-shell" className={s.frame}>
      <main className={s.view}>{children}</main>
      <MiniPlayer />
      <BottomNav />
    </div>
  );
}
