'use client';
import { useState } from 'react';
import { useToast } from '@/components/shell/Toast';
import { samplePostcards, type Track } from '@/lib/sample/postcards';
import { currentUser } from '@/lib/sample/user';
import SendPostcardModal from './SendPostcardModal';
import s from './Postcards.module.css';

export default function Postcards() {
  const [cards, setCards] = useState(samplePostcards);
  const [sendTo, setSendTo] = useState<string | null>(null);
  const toast = useToast();

  const send = (friend: string, track: Track, note: string) => {
    setCards(list => [{ id: `pc-${Date.now()}`, direction: 'outgoing', friend, avatar: currentUser.avatar, track, note, saved: false }, ...list]);
    setSendTo(null);
    toast(`sent “${track.title}” postcard to ${friend} ✉`);
  };
  const toggleSaved = (id: string) => setCards(list => list.map(c => c.id === id ? { ...c, saved: !c.saved } : c));

  return (
    <section className={s.list}>
      <button type="button" className={s.new} onClick={() => setSendTo('Melo')}>✉ send a postcard</button>
      {cards.map(c => {
        const sent = c.direction === 'outgoing';
        return (
          <article key={c.id} className={s.card}>
            <header className={s.from}>
              <img src={c.avatar} alt="" className={s.avatar} />
              {sent ? `you sent a song postcard to ${c.friend}` : `${c.friend} thought about you with this song`}
            </header>
            <div className={s.song}>
              <img src={c.track.cover} alt="" className={s.cover} />
              <div className={s.info}>
                <p className={s.title}>{c.track.title}</p>
                <p className={s.artist}>{c.track.artist}</p>
                <p className={s.note}>“{c.note}”</p>
              </div>
              <button type="button" aria-label={`preview ${c.track.title}`} onClick={() => c.track.preview ? new Audio(c.track.preview).play().catch(() => toast('preview unavailable')) : toast('no preview for this track')}>▶</button>
            </div>
            <div className={s.actions}>
              <button type="button" aria-pressed={c.saved} className={s.spotify} onClick={() => toggleSaved(c.id)}>{c.saved ? 'Saved to Spotify ✓' : '+ Spotify'}</button>
              <button type="button" className={s.reply} onClick={() => setSendTo(c.friend)}>{sent ? 'send another' : 'send one back'}</button>
            </div>
          </article>
        );
      })}
      {sendTo && <SendPostcardModal initialFriend={sendTo} onClose={() => setSendTo(null)} onSend={send} />}
    </section>
  );
}
