'use client';
import { useState } from 'react';
import { InspectModal } from '@/components/feed/LogModals';
import { useToast } from '@/components/shell/Toast';
import { currentUser } from '@/lib/sample/user';
import { useProfile } from './ProfileProvider';
import s from './Profile.module.css';

export default function LogsTab() {
  const { logs, setLogs } = useProfile();
  const [openId, setOpenId] = useState<number | null>(null);
  const toast = useToast();
  const mine = logs.filter(l => l.user === currentUser.name);
  const open = mine.find(l => l.id === openId);
  return (
    <>
      {!mine.length && <p className={s.muted}>no logs yet. log a song from the feed.</p>}
      {mine.map(l => (
        <button type="button" key={l.id} className={s.entry} onClick={() => setOpenId(l.id)}>
          {l.type === 'video' ? <video src={l.media} muted playsInline preload="metadata" /> : <img src={l.media} alt="" />}
          <span><strong>{l.song}</strong> <small>{l.stamp}</small><br /><span className={s.muted}>{l.artist}</span><br />{l.review}</span>
        </button>
      ))}
      {open && <InspectModal log={open} onClose={() => setOpenId(null)} onSave={next => { setLogs(list => list.map(l => l.id === next.id ? next : l)); setOpenId(null); toast('frame saved'); }} />}
    </>
  );
}
