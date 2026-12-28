'use client';
import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import s from '@/components/feed/Feed.module.css';

export default function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return createPortal(
    <div className={s.backdrop} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={s.sheet} role="dialog" aria-modal="true" aria-label={title}>
        <div className={s.row}><h2>{title}</h2><button type="button" onClick={onClose} aria-label="close">✕</button></div>
        {children}
      </div>
    </div>,
    document.getElementById('app-shell')!,
  );
}
