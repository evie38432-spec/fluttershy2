'use client';
import { useState } from 'react';
import { useProfile } from '@/components/profile/ProfileProvider';
import ShelfPicker from '@/components/fields/ShelfPicker';
import { useShelves } from '@/components/shelves/ShelfProvider';
import { catalog } from '@/lib/sample/postcards';
import type { Track } from '@/lib/sample/shelf';
import { useToast } from '@/components/shell/Toast';
import { frames, moods, type Log } from '@/lib/sample/feed';
import { InspectModal, Media, QuickLogModal } from './LogModals';
import Eq from '@/components/player/Eq';
import { usePlayer } from '@/components/player/PlayerProvider';
import ReactionPicker from '@/components/shell/ReactionPicker';
import s from './Feed.module.css';

export default function LogFeed({ adding, setAdding }: { adding: boolean; setAdding: (v: boolean) => void }) {
  const { logs, setLogs } = useProfile();
  const [mood, setMood] = useState('All');
  const [inspect, setInspect] = useState<Log | null>(null);
  const toast = useToast();
  const { track, playing, play } = usePlayer();
  const { shelves } = useShelves();
  const [picking, setPicking] = useState<Track | null>(null);
  // Reuse the catalog track when it matches, so both tabs agree on what is saved.
  const toTrack = (l: Log): Track => catalog.find(t => t.title.toLowerCase() === l.song.toLowerCase() && t.artist.toLowerCase() === l.artist.toLowerCase())
    ?? { id: `log:${l.song}|${l.artist}`.toLowerCase(), title: l.song, artist: l.artist, cover: l.type === 'image' ? l.media : catalog[0].cover };
  const shelved = (l: Log) => shelves.some(sh => sh.trackIds.includes(toTrack(l).id));
  const update = (next: Log) => setLogs(list => list.map(l => l.id === next.id ? next : l));
  const visible = logs.filter(l => mood === 'All' || l.vibe === mood);
  return (
    <>
      <div className={s.chips}>
        {moods.map(m => <button type="button" key={m} aria-pressed={m === mood} onClick={() => setMood(m)}>{m}</button>)}
      </div>
      {visible.map(l => (
        <article key={l.id} className={s.card} style={{ background: frames[l.frame] }}>
          <div className={s.row}><span className={s.who}><img src={l.avatar} alt="" />{l.user}</span><small>{l.time}</small></div>
          <Media log={l} />
          <div className={s.row}><h2>{l.song} — {l.artist}</h2><small>{l.stamp}</small></div>
          {l.pin && <p><em>{l.pin}</em></p>}
          <p>{l.review}</p>
          <button type="button" onClick={() => play({ id: `log-${l.id}`, title: l.song, artist: l.artist, cover: l.type === 'image' ? l.media : catalog[0].cover, preview: l.preview })}>{track?.id === `log-${l.id}` && playing ? '❚❚ pause' : '▶ preview'}{track?.id === `log-${l.id}` && <span style={{ position: 'relative', display: 'inline-block', width: 28, height: 14, marginLeft: 6 }}><Eq playing={playing} /></span>}</button>
          <ReactionPicker text={`${l.song} ${l.vibe} ${l.review} ${l.pin}`} value={l.reaction} onPick={reaction => update({ ...l, reaction, count: l.count + (l.reaction ? 0 : 1) })} />
          <div className={s.row}>
            <span>{l.reaction ?? '♡'} {l.count}</span>
            <button type="button" aria-pressed={shelved(l)} onClick={() => setPicking(toTrack(l))}>{shelved(l) ? 'shelved ✓' : '+ shelf'}</button>
            <button type="button" onClick={() => setInspect(l)}>inspect</button>
          </div>
        </article>
      ))}
      {!visible.length && <p className={s.card}>no logs for this mood yet. tap + log to add one.</p>}
      {picking && <ShelfPicker track={picking} onClose={() => setPicking(null)} />}
      {inspect && <InspectModal log={inspect} onClose={() => setInspect(null)} onSave={next => { update(next); setInspect(null); toast('frame saved'); }} />}
      {adding && <QuickLogModal onClose={() => setAdding(false)} onPublish={log => { setLogs(list => [log, ...list]); setMood('All'); setAdding(false); toast('published your log!'); }} />}
    </>
  );
}
