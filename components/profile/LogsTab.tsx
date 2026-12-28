'use client';
import { useState } from 'react';
import { InspectModal, Media } from '@/components/feed/LogModals';
import { useToast } from '@/components/shell/Toast';
import { currentUser } from '@/lib/sample/user';
import { useProfile } from './ProfileProvider';
import s from './Profile.module.css';

export default function LogsTab() {
  const { logs, setLogs, me } = useProfile();
  const [openId, setOpenId] = useState<number | null>(null);
  const [receipts, setReceipts] = useState<number[]>([]);
  const toast = useToast();
  const mine = logs.filter(l => l.user === currentUser.name);
  const open = mine.find(l => l.id === openId);
  return (
    <>
      {!mine.length && <p className={s.muted}>no logs yet. log a song from the feed.</p>}
      {mine.map(l => {
        const receipt = receipts.includes(l.id);
        return (
          <article key={l.id} className={receipt ? s.receipt : s.card}>
            {receipt ? <>
              <p>fluttershy * listening receipt</p>
              <p>@{me.username} · {l.time}</p><hr />
              <p><strong>{l.song}</strong><br />{l.artist}</p>
              <p>cue {l.stamp}</p>
              {l.pin && <p>{l.pin}</p>}
              <p>{l.review}</p><hr />
              <p className={s.stamp}>{l.vibe} · {l.reaction ?? '♡'} {l.count}</p>
              <div className={s.barcode} aria-hidden />
            </> : <>
              <Media log={l} />
              <div className={s.row}><h2>{l.song}<br /><small>{l.artist}</small></h2><span className={s.stamp}>{l.vibe}</span></div>
              <p className={s.serif}>{l.review}</p>
              <p className={s.muted}>{l.time} · {l.stamp} · {l.reaction ?? '♡'} {l.count}</p>
            </>}
            <div className={s.row}>
              <button type="button" aria-pressed={receipt} onClick={() => setReceipts(r => receipt ? r.filter(x => x !== l.id) : [...r, l.id])}>{receipt ? 'card view' : 'receipt view'}</button>
              <button type="button" onClick={() => setOpenId(l.id)}>inspect</button>
            </div>
          </article>
        );
      })}
      {open && <InspectModal log={open} onClose={() => setOpenId(null)} onSave={next => { setLogs(list => list.map(l => l.id === next.id ? next : l)); setOpenId(null); toast('frame saved'); }} />}
    </>
  );
}
