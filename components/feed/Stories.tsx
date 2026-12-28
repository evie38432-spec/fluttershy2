'use client';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { useToast } from '@/components/shell/Toast';
import { sampleStories } from '@/lib/sample/stories';
import { useRoom } from '@/components/room/RoomProvider';
import ReactionPicker from '@/components/shell/ReactionPicker';
import s from './Stories.module.css';

function Viewer({ index, go, onClose, onReact }: { index: number; go: (i: number) => void; onClose: () => void; onReact: (emoji: string) => void }) {
  const story = sampleStories[index];
  const [held, setHeld] = useState(false);
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState('');
  const start = useRef<{ x: number; at: number } | null>(null);
  const next = () => index < sampleStories.length - 1 ? go(index + 1) : onClose();
  const prev = () => go(Math.max(0, index - 1));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const down = (e: PointerEvent) => {
    if ((e.target as HTMLElement).closest('button, input, form')) return;
    start.current = { x: e.clientX, at: Date.now() };
    setHeld(true);
  };
  const cancel = () => { start.current = null; setHeld(false); };
  const up = (e: PointerEvent) => {
    const from = start.current;
    cancel();
    if (!from) return;
    const dx = e.clientX - from.x;
    if (Math.abs(dx) > 50) return dx < 0 ? next() : prev();
    if (Date.now() - from.at > 250) return; // a hold only pauses
    const box = e.currentTarget.getBoundingClientRect();
    if (e.clientX - box.left < box.width / 3) prev(); else next();
  };

  return createPortal(
    <div className={s.viewer} role="dialog" aria-modal="true" aria-label={`${story.user}’s obsession`} onPointerDown={down} onPointerUp={up} onPointerCancel={cancel} onPointerLeave={cancel} onContextMenu={e => e.preventDefault()}>
      <div>
        <div className={s.bars}>
          {sampleStories.map((st, i) => (
            <div key={st.id} className={s.track}>
              {i < index && <div className={s.done} />}
              {i === index && <div key={index} className={s.fill} style={{ animationPlayState: held || typing || text ? 'paused' : 'running' }} onAnimationEnd={next} />}
            </div>
          ))}
        </div>
        <header className={s.head}>
          <img src={story.avatar} alt="" className={s.small} />
          <div className={s.who}><strong>{story.user}</strong><span>2h ago, 24h obsession</span></div>
          <button type="button" autoFocus onClick={onClose} aria-label="close" className={s.ghost}>✕</button>
        </header>
      </div>
      <figure className={s.polaroid}>
        <img src={story.photo} alt="" className={s.photo} draggable={false} />
        <div className={s.meta}>
          <div className={s.names}><p className={s.song}>{story.song}</p><p className={s.artist}>{story.artist}</p></div>
          <span className={s.eq} aria-hidden><i /><i /><i /></span>
        </div>
        <figcaption>{story.caption}</figcaption>
      </figure>
      <div className={s.replies}>
        <ReactionPicker text={`${story.song} ${story.caption}`} onPick={onReact} />
        <form onSubmit={e => { e.preventDefault(); if (text.trim()) onReact(text.trim()); }}>
          <input aria-label="reply to story" value={text} maxLength={120} placeholder="Reply to story..." onChange={e => setText(e.target.value)} onFocus={() => setTyping(true)} onBlur={() => setTyping(false)} />
          <button type="submit">send</button>
        </form>
      </div>
    </div>,
    document.getElementById('app-shell')!,
  );
}

export default function Stories() {
  const [open, setOpen] = useState<number | null>(null);
  const toast = useToast();
  const { reply } = useRoom();
  return (
    <section className={s.section}>
      <div className={s.label}><span>24h obsessions</span><em>tap to listen</em></div>
      <div className={s.strip}>
        {sampleStories.map((story, i) => (
          <button type="button" key={story.id} className={s.bubble} onClick={() => setOpen(i)}>
            <span className={s.ring}><img src={story.avatar} alt="" /></span>
            {story.user}
          </button>
        ))}
      </div>
      {open !== null && <Viewer key={open} index={open} go={setOpen} onClose={() => setOpen(null)} onReact={msg => { reply(`replied to ${sampleStories[open].user}’s story: ${msg}`); toast('reply sent to late night rotations'); setOpen(null); }} />}
    </section>
  );
}
