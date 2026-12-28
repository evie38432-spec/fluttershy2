'use client';
import { useState, type FormEvent } from 'react';
import { useToast } from '@/components/shell/Toast';
import s from './Feed.module.css';

const options = [['rain', 'rainy window & soft piano', 18], ['static', 'underground bedroom guitar', 15], ['daydream', 'golden hour synth yearning', 9]] as const;

export default function Vibes() {
  const [vote, setVote] = useState<string | null>(null);
  const [lines, setLines] = useState([['maya', 'windows fogged up with a warm lamp on'], ['jules', 'every chorus feels like a quiet memory']]);
  const [line, setLine] = useState('');
  const toast = useToast();
  const total = 42 + (vote ? 1 : 0);
  const add = (e: FormEvent) => {
    e.preventDefault();
    if (!line.trim()) return;
    setLines([...lines, ['evelyna', line.trim()]]);
    setLine('');
    toast('added your line to the chain');
  };
  return (
    <>
      <section className={s.card}>
        <div className={s.row}><h2>what’s setting the mood right now?</h2><small>{total} votes</small></div>
        {options.map(([id, label, base]) => {
          const n = base + (vote === id ? 1 : 0);
          const pct = Math.round((n / total) * 100);
          return (
            <button type="button" key={id} className={s.option} aria-pressed={vote === id} style={{ background: `linear-gradient(90deg, var(--accent-soft) ${pct}%, transparent ${pct}%)` }} onClick={() => { setVote(id); toast('vibe check logged'); }}>
              <span>{label}</span><span>{pct}%</span>
            </button>
          );
        })}
      </section>
      <section className={s.card}><small>resonated together</small><p><strong>maya</strong> & <strong>jules</strong> both spun <em>The Other Woman</em> today</p></section>
      <section className={s.card}>
        <small>1-line lyric chain, no pressure</small>
        {lines.map(([user, text], i) => <p key={i} className={s.line}><small>{user}</small> {text}</p>)}
        <form onSubmit={add} className={s.row}>
          <input aria-label="add a line" maxLength={80} value={line} onChange={e => setLine(e.target.value)} placeholder="add a line" />
          <button type="submit">add</button>
        </form>
      </section>
    </>
  );
}
