'use client';
import { useEffect, useState } from 'react';
import { usePlayer } from '@/components/player/PlayerProvider';
import { catalog } from '@/lib/sample/postcards';
import type { Track } from '@/lib/sample/shelf';

export default function TrackSearch({ onPick }: { onPick: (t: Track) => void }) {
  const { play } = usePlayer();
  const [q, setQ] = useState('');
  const [hits, setHits] = useState<Track[]>([]);
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');

  useEffect(() => {
    if (!q.trim()) { setState('idle'); setHits([]); return; }
    setState('loading');
    const ctrl = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/music-search?q=${encodeURIComponent(q)}`, { signal: ctrl.signal });
        if (!res.ok) throw new Error();
        setHits((await res.json()).results);
        setState('done');
      } catch { if (!ctrl.signal.aborted) { setHits([]); setState('error'); } }
    }, 350);
    return () => { clearTimeout(timer); ctrl.abort(); };
  }, [q]);

  const addCustom = () => {
    if (!title.trim() || !artist.trim()) return;
    onPick({ id: `custom-${title}-${artist}`.toLowerCase(), title: title.trim(), artist: artist.trim(), cover: catalog[0].cover });
    setTitle(''); setArtist('');
  };
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 8 }}>
      <input type="search" aria-label="search songs" value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => e.key === 'Enter' && e.preventDefault()} placeholder="search any song or artist" />
      <p role="status">{state === 'loading' ? 'digging through the crates…' : state === 'error' ? 'search is unavailable. add it by hand below.' : state === 'done' && !hits.length ? 'nothing found. add it by hand below.' : ''}</p>
      <div style={{ maxHeight: 220, overflowY: 'auto', display: 'grid', gap: 6 }}>
        {hits.map(t => (
          <div key={t.id} style={{ display: 'grid', gap: 4 }}>
            <button type="button" style={{ display: 'flex', gap: 8, alignItems: 'center', textAlign: 'left' }} onClick={() => { onPick(t); setQ(''); }}>
              <img src={t.cover} alt="" width={32} height={32} style={{ borderRadius: 6 }} />{t.title} — {t.artist}
            </button>
            {t.preview && <button type="button" onClick={() => play(t)}>▶ preview</button>}
          </div>
        ))}
      </div>
      <details>
        <summary>add a custom track (SoundCloud, underground)</summary>
        <input aria-label="title" value={title} onChange={e => setTitle(e.target.value)} placeholder="title" />
        <input aria-label="artist" value={artist} onChange={e => setArtist(e.target.value)} placeholder="artist" />
        <button type="button" onClick={addCustom}>use this track</button>
      </details>
    </div>
  );
}
