'use client';
import { useEffect, useState } from 'react';
import ShelfPicker from '@/components/fields/ShelfPicker';
import { useShelves } from '@/components/shelves/ShelfProvider';
import { pockets } from '@/lib/sample/fields';
import type { Track } from '@/lib/sample/shelf';
import s from '@/components/fields/Fields.module.css';

export default function Page() {
  const [pocketId, setPocketId] = useState(pockets[0].id);
  const [playing, setPlaying] = useState<string | null>(null);
  const [picking, setPicking] = useState<Track | null>(null);
  const { shelves } = useShelves();
  const pocket = pockets.find(p => p.id === pocketId)!;

  // Simulated 30s preview; no audio until official embeds are added.
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setPlaying(null), 30000);
    return () => clearTimeout(timer);
  }, [playing]);

  return (
    <div className={s.page}>
      <h1>fields</h1>
      <div className={s.pills}>
        {pockets.map(p => <button type="button" key={p.id} aria-pressed={p.id === pocketId} onClick={() => { setPocketId(p.id); setPlaying(null); }}>{p.name}</button>)}
      </div>
      <section className={s.banner}>
        <span className={s.tag}>{pocket.tag}</span>
        <h2>{pocket.name}</h2>
        <p className={s.muted}>{pocket.description}</p>
      </section>
      {pocket.tracks.map(t => {
        const saved = shelves.some(sh => sh.trackIds.includes(t.id));
        const on = playing === t.id;
        return (
          <article key={t.id} className={s.track}>
            <img src={t.cover} alt="" />
            <div className={s.info}>
              <h3>{t.title}</h3>
              <p className={s.muted}>{t.artist}</p>
              <p className={s.reason}>{on ? '30s preview playing' : t.reason}</p>
            </div>
            <button type="button" aria-label={`${on ? 'stop' : 'preview'} ${t.title}`} onClick={() => setPlaying(on ? null : t.id)}>{on ? '■' : '▶'}</button>
            <button type="button" onClick={() => setPicking(t)}>{saved ? 'saved ✓' : '+ shelf'}</button>
          </article>
        );
      })}
      {picking && <ShelfPicker track={picking} onClose={() => setPicking(null)} />}
    </div>
  );
}
