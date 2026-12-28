'use client';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import Sheet from '@/components/shell/Sheet';
import { sampleThreads } from '@/lib/sample/dms';
import { currentUser } from '@/lib/sample/user';
import s from './Feed.module.css';

export default function FeedHeader({ onLog }: { onLog: () => void }) {
  const [threads, setThreads] = useState(sampleThreads);
  const [activeId, setActiveId] = useState(sampleThreads[0].id);
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(true);
  const [text, setText] = useState('');
  const thread = threads.find(t => t.id === activeId)!;
  const send = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setThreads(list => list.map(t => t.id === activeId ? { ...t, messages: [...t.messages, { sender: currentUser.name, text: text.trim(), time: 'just now' }] } : t));
    setText('');
  };
  return (
    <header className={s.header}>
      <h1><span className={s.logo} aria-hidden />fluttershy</h1>
      <Link href="/room" className={s.rooms}>● 3 rooms</Link>
      <button type="button" onClick={onLog} aria-label="log a song">+</button>
      <button type="button" onClick={() => { setOpen(true); setUnread(false); }} aria-label={unread ? 'messages, unread' : 'messages'}>
        ✉{unread && <span className={s.dot} />}
      </button>
      {open && (
        <Sheet title={`${thread.name} (${thread.handle})`} onClose={() => setOpen(false)}>
          <div className={s.chips}>{threads.map(t => <button type="button" key={t.id} aria-pressed={t.id === activeId} onClick={() => setActiveId(t.id)}>{t.name}</button>)}</div>
          <div className={s.messages}>
            {thread.messages.map((m, i) => (
              <div key={i} className={m.sender === currentUser.name ? s.mine : s.theirs}>
                <p>{m.text}</p><small>{m.sender}, {m.time}</small>
              </div>
            ))}
            <div key={thread.messages.length} ref={el => el?.scrollIntoView({ block: 'nearest' })} />
          </div>
          <form onSubmit={send} className={s.row}>
            <input aria-label="message" value={text} onChange={e => setText(e.target.value)} placeholder="write a message" />
            <button type="submit">send</button>
          </form>
        </Sheet>
      )}
    </header>
  );
}
