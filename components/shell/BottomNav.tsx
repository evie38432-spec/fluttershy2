'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useProfile } from '@/components/profile/ProfileProvider';
import { motion } from 'motion/react';
import s from './BottomNav.module.css';

const icons: Record<string, string[]> = {"feed": ["M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"], "fields": ["M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"], "room": ["M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z"]};

export default function BottomNav() {
  const path = usePathname();
  const { me } = useProfile();
  return (
    <nav className={s.nav}>
      {['feed', 'fields', 'room', 'scrapbook'].map(tab => (
        <Link key={tab} href={`/${tab}`} className={s.tab} aria-current={path === `/${tab}` ? 'page' : undefined}>
          {icons[tab] ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              {icons[tab].map(d => <path key={d} d={d} />)}
            </svg>
          ) : <img src={me.avatar} alt="" className={s.avatar} />}
          {tab}
          {path === `/${tab}` && <motion.span layoutId="tab" className={s.dot} transition={{ type: 'spring', stiffness: 500, damping: 35 }} />}
        </Link>
      ))}
    </nav>
  );
}
