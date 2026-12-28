'use client';
import { useState, type FormEvent } from 'react';
import MediaLink from '@/components/shell/MediaLink';
import Sheet from '@/components/shell/Sheet';
import { useToast } from '@/components/shell/Toast';
import { frames, moods, type Log } from '@/lib/sample/feed';
import { catalog } from '@/lib/sample/postcards';
import { currentUser } from '@/lib/sample/user';
import s from './Feed.module.css';

export const Media = ({ log }: { log: Pick<Log, 'media' | 'type'> }) =>
  log.type === 'video'
    ? <video className={s.media} src={log.media} controls playsInline />
    : <img className={s.media} src={log.media} alt="" />;

export function InspectModal({ log, onClose, onSave }: { log: Log; onClose: () => void; onSave: (log: Log) => void }) {
  const [frame, setFrame] = useState(log.frame);
  const [review, setReview] = useState(log.review);
  return (
    <Sheet title={`${log.song} — ${log.artist}`} onClose={onClose}>
      <div className={s.polaroid} style={{ background: frames[frame] }}><Media log={log} /><p>{review}</p></div>
      <div className={s.chips}>{(Object.keys(frames) as Log['frame'][]).map(f => <button type="button" key={f} aria-pressed={f === frame} onClick={() => setFrame(f)}>{f}</button>)}</div>
      {log.user === currentUser.name && <textarea aria-label="note" value={review} onChange={e => setReview(e.target.value)} />}
      <button type="button" className={s.primary} onClick={() => onSave({ ...log, frame, review })}>save look</button>
    </Sheet>
  );
}

export function QuickLogModal({ onClose, onPublish }: { onClose: () => void; onPublish: (log: Log) => void }) {
  const [track, setTrack] = useState('');
  const [media, setMedia] = useState<{ media: string; type: Log['type'] } | null>(null);
  const [url, setUrl] = useState('');
  const toast = useToast();
  const [stamp, setStamp] = useState('');
  const [vibe, setVibe] = useState(moods[1]);
  const [review, setReview] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!track.trim()) return;
    if (url.trim()) return toast('tap “use link” first, or clear the link');
    const [song, artist = 'independent'] = track.split('—').map(p => p.trim());
    const fallback = catalog.find(t => t.title === song)?.cover ?? catalog[0].cover;
    onPublish({ id: Date.now(), user: currentUser.name, avatar: currentUser.avatar, time: 'just now', vibe, song, artist, ...(media ?? { media: fallback, type: 'image' as const }), stamp: stamp.trim() || '▶ 01:42', pin: '', review: review.trim(), frame: 'default', count: 1, resonated: true, saved: true });
  };
  return (
    <Sheet title="log a song" onClose={onClose}>
      <form onSubmit={submit} className={s.form}>
        <input aria-label="track" required list="tracks" value={track} onChange={e => setTrack(e.target.value)} placeholder="song — artist" />
        <datalist id="tracks">{catalog.map(t => <option key={t.id} value={`${t.title} — ${t.artist}`} />)}</datalist>
        <label>photo or video
          <input type="file" accept="image/*,video/*" onChange={e => {
            const f = e.target.files?.[0];
            if (f) setMedia({ media: URL.createObjectURL(f), type: f.type.startsWith('video/') ? 'video' : 'image' });
          }} />
        </label>
        <MediaLink url={url} onUrl={setUrl} onMedia={setMedia} />
        {media && <Media log={media} />}
        <input aria-label="timestamp" value={stamp} onChange={e => setStamp(e.target.value)} placeholder="▶ 01:42" />
        <select aria-label="mood" value={vibe} onChange={e => setVibe(e.target.value)}>{moods.slice(1).map(m => <option key={m}>{m}</option>)}</select>
        <textarea aria-label="review" value={review} onChange={e => setReview(e.target.value)} placeholder="what did it feel like?" />
        <button type="submit" className={s.primary}>publish log</button>
      </form>
    </Sheet>
  );
}
