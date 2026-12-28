'use client';
import { useEffect, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { catalog, friends, type Track } from '@/lib/sample/postcards';
import TrackSearch from '@/components/shell/TrackSearch';
import s from './Postcards.module.css';

type Props = { initialFriend: string; onClose: () => void; onSend: (friend: string, track: Track, note: string) => void };

export default function SendPostcardModal({ initialFriend, onClose, onSend }: Props) {
  const [friend, setFriend] = useState(initialFriend);
  const [track, setTrack] = useState<Track>(catalog[0]);
  const [note, setNote] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (note.trim()) onSend(friend, track, note.trim());
  };

  // Portal keeps the sheet inside the phone frame and above the nav.
  return createPortal(
    <div className={s.backdrop} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={s.sheet} role="dialog" aria-modal="true" aria-label="send a song to a friend">
        <div className={s.head}>
          <h2 className={s.heading}>send a song to a friend</h2>
          <button type="button" onClick={onClose} aria-label="close">✕</button>
        </div>
        <form onSubmit={submit} className={s.form}>
          <fieldset className={s.pills}>
            <legend>who are you thinking of?</legend>
            {friends.map(f => <button type="button" key={f} aria-pressed={f === friend} onClick={() => setFriend(f)}>{f}</button>)}
          </fieldset>
          <p>sending: {track.title} — {track.artist}</p>
          <TrackSearch onPick={setTrack} />
          <label>1-line postcard note
            <input autoFocus required maxLength={90} value={note} onChange={e => setNote(e.target.value)} placeholder="heard this chorus and thought of you" />
          </label>
          <button type="submit" className={s.send}>send song postcard ✉</button>
        </form>
      </div>
    </div>,
    document.getElementById('app-shell')!,
  );
}
