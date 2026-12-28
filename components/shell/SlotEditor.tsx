'use client';
import { useState } from 'react';
import type { Track } from '@/lib/sample/shelf';
import TrackSearch from './TrackSearch';

// Up to five slots: pick a slot to swap it, or search to fill the next empty one.
export default function SlotEditor({ tracks, onChange }: { tracks: Track[]; onChange: (t: Track[]) => void }) {
  const [slot, setSlot] = useState<number | null>(null);
  const move = (i: number, by: number) => { const next = [...tracks]; [next[i], next[i + by]] = [next[i + by], next[i]]; onChange(next); setSlot(null); };
  const pick = (t: Track) => {
    if (tracks.some(x => x.id === t.id)) return;
    if (slot !== null) onChange(tracks.map((x, i) => i === slot ? t : x));
    else if (tracks.length < 5) onChange([...tracks, t]);
    setSlot(null);
  };
  return (
    <>
      {tracks.map((t, i) => (
        <div key={t.id} style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <button type="button" aria-pressed={slot === i} onClick={() => setSlot(slot === i ? null : i)} style={{ flex: 1, textAlign: 'left', fontWeight: slot === i ? 700 : 400 }}>{i + 1}. {t.title} — {t.artist}</button>
          <button type="button" aria-label="move up" disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
          <button type="button" aria-label="move down" disabled={i === tracks.length - 1} onClick={() => move(i, 1)}>↓</button>
          <button type="button" aria-label="remove" onClick={() => { onChange(tracks.filter((_, x) => x !== i)); setSlot(null); }}>✕</button>
        </div>
      ))}
      <small>{slot !== null ? `search to swap slot ${slot + 1}` : tracks.length < 5 ? `${5 - tracks.length} empty, search to fill` : 'full. tap a slot to swap it'}</small>
      <TrackSearch onPick={pick} />
    </>
  );
}
