'use client';
import { useEffect, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { catalog, friends, type Track } from '@/lib/sample/postcards';
import s from './Postcards.module.css';

type Props = { initialFriend: string; onClose: () => void; onSend: (friend: string, track: Track, note: string) => void };

export default function SendPostcardModal({ initialFriend, onClose, onSend }: Props) {
  const [friend, setFriend] = useState(initialFriend);
  const [trackId, setTrackId] = useState(catalog[0].id);
  const [note, setNote] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const track = catalog.find(t => t.id === trackId);
    if (track && note.trim()) onSend(friend, track, note.trim());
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
          <label>pick a track
            <select value={trackId} onChange={e => setTrackId(e.target.value)}>
              {catalog.map(t => <option key={t.id} value={t.id}>{t.title} — {t.artist}</option>)}
            </select>
          </label>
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
