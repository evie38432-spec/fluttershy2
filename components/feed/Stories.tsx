'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useToast } from '@/components/shell/Toast';
import { sampleStories, type Story } from '@/lib/sample/stories';
import s from './Stories.module.css';

function Viewer({ story, onClose, onReact }: { story: Story; onClose: () => void; onReact: (emoji: string) => void }) {
  const [held, setHeld] = useState(false);
  const release = () => setHeld(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return createPortal(
    <div className={s.viewer} role="dialog" aria-modal="true" aria-label={`${story.user}’s obsession`} onPointerDown={() => setHeld(true)} onPointerUp={release} onPointerCancel={release} onPointerLeave={release} onContextMenu={e => e.preventDefault()}>
      <div>
        <div className={s.track}>
          <div className={s.fill} style={{ animationPlayState: held ? 'paused' : 'running' }} onAnimationEnd={onClose} />
        </div>
        <header className={s.head}>
          <img src={story.avatar} alt="" className={s.small} />
          <div className={s.who}><strong>{story.user}</strong><span>2h ago, 24h obsession</span></div>
          <button type="button" autoFocus onClick={onClose} aria-label="close" className={s.ghost}>✕</button>
        </header>
      </div>
      <figure className={s.polaroid}>
        <img src={story.photo} alt="" className={s.photo} />
        <div className={s.meta}>
          <div className={s.names}><p className={s.song}>{story.song}</p><p className={s.artist}>{story.artist}</p></div>
          <span className={s.eq} aria-hidden><i /><i /><i /></span>
        </div>
        <figcaption>{story.caption}</figcaption>
      </figure>
      <div className={s.reactions}>
        {[['🥀', 'felt this'], ['💿', 'on repeat']].map(([emoji, label]) => (
          <button type="button" key={label} className={s.ghost} onClick={() => onReact(emoji)}>{emoji} {label}</button>
        ))}
      </div>
    </div>,
    document.getElementById('app-shell')!,
  );
}

export default function Stories() {
  const [open, setOpen] = useState<Story | null>(null);
  const toast = useToast();
  return (
    <section className={s.section}>
      <div className={s.label}><span>24h obsessions</span><em>tap to listen</em></div>
      <div className={s.strip}>
        {sampleStories.map(story => (
          <button type="button" key={story.id} className={s.bubble} onClick={() => setOpen(story)}>
            <span className={s.ring}><img src={story.avatar} alt="" /></span>
            {story.user}
          </button>
        ))}
      </div>
      {open && <Viewer story={open} onClose={() => setOpen(null)} onReact={emoji => { toast(`sent ${emoji} reaction`); setOpen(null); }} />}
    </section>
  );
}
