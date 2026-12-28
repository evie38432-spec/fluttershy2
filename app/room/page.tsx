'use client';
import { useState, type FormEvent } from 'react';
import { useRoom } from '@/components/room/RoomProvider';
import s from '@/components/room/Room.module.css';
import TrackSearch from '@/components/shell/TrackSearch';
import ReactionPicker from '@/components/shell/ReactionPicker';
import Sheet from '@/components/shell/Sheet';
import { useToast } from '@/components/shell/Toast';
import { catalog } from '@/lib/sample/postcards';
import { avatars, details } from '@/lib/sample/rooms';

export default function Page() {
  const { rooms, room, join, post, playing, setPlaying } = useRoom();
  const [text, setText] = useState('');
  const [note, setNote] = useState('');
  const [sharing, setSharing] = useState(false);
  const toast = useToast();

  if (!room) return (
    <div className={s.page}>
      <h1>discover & join rooms</h1>
      {rooms.map(r => (
        <article key={r.id} className={s.card}>
          <div className={s.row}><h2>{r.name}</h2><small>{r.members.length} listening</small></div>
          <p className={s.muted}>{r.vibe}</p>
          <div className={s.now}><img src={r.spinning.cover} alt="" /><p><small>spinning now</small><br />{r.spinning.title} — {r.spinning.artist}</p></div>
          <button type="button" className={s.primary} onClick={() => { join(r.id); toast('stepped into cozy listening room'); }}>step into room →</button>
        </article>
      ))}
    </div>
  );

  const send = (e: FormEvent) => {
    e.preventDefault();
    if (text.trim()) post(text.trim());
    setText('');
  };
  const { spinning } = room;
  return (
    <div className={`${s.page} ${s.active}`}>
      <div className={s.row}><h1>{room.name}</h1><button type="button" onClick={() => join(null)}>← all rooms</button></div>
      <p className={s.muted}>{room.vibe}, with {room.members.join(', ')}</p>
      <section className={s.card}>
        <div className={s.player}>
          <div className={s.disc} style={{ animationPlayState: playing ? 'running' : 'paused' }}><img src={spinning.cover} alt="" /></div>
          <div className={s.info}>
            <small>shared by {spinning.addedBy}, {spinning.pin}</small>
            <h2>{spinning.title}</h2>
            <p className={s.muted}>{spinning.artist}{spinning.album && ` • ${spinning.album}`}</p>
          </div>
        </div>
        <div className={s.row}>
          <button type="button" onClick={() => setPlaying(!playing)}>{playing ? '❚❚ pause' : '▶ play'}</button>
          <button type="button" onClick={() => setSharing(true)}>+ share a track</button>
        </div>
      </section>
      <div className={s.chat} aria-live="polite">
        {room.messages.map((m, i) => (
          <div key={i} className={s.message}>
            <img src={avatars[m.user]} alt="" />
            <p><small>{m.user}, {m.time}</small><br />{m.text}</p>
          </div>
        ))}
        <div key={room.messages.length} ref={el => el?.scrollIntoView({ block: 'nearest' })} />
      </div>
      <ReactionPicker text={`${spinning.title} ${room.name} ${room.vibe}`} onPick={post} />
      <form onSubmit={send} className={s.row}>
        <input aria-label="message" value={text} onChange={e => setText(e.target.value)} placeholder="say something soft" />
        <button type="submit">send</button>
      </form>
      {sharing && (
        <Sheet title="share a track" onClose={() => setSharing(false)}>
          <input className={s.field} aria-label="note" maxLength={90} value={note} onChange={e => setNote(e.target.value)} placeholder="add a note (optional)" />
          <TrackSearch onPick={t => {
            post(`put on “${t.title}”${note.trim() && ` — ${note.trim()}`}`, { ...t, album: t.album ?? '', pin: '▶ 00:00', addedBy: '@evelyna' });
            setNote(''); setSharing(false); setPlaying(true);
          }} />
          {catalog.map(t => (
            <button type="button" key={t.id} className={s.choice} onClick={() => {
              post(note.trim() ? `put on “${t.title}” — ${note.trim()}` : `put on “${t.title}” by ${t.artist} 💿`, { ...t, ...details[t.id], addedBy: '@evelyna' });
              setNote(''); setSharing(false); setPlaying(true); toast(`now spinning “${t.title}” in room`);
            }}>
              <img src={t.cover} alt="" /><span>{t.title} — {t.artist}</span><small>{details[t.id].pin}</small>
            </button>
          ))}
        </Sheet>
      )}
    </div>
  );
}
