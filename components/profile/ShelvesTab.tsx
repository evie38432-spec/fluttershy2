'use client';
import { useState } from 'react';
import Sheet from '@/components/shell/Sheet';
import { useShelves } from '@/components/shelves/ShelfProvider';
import TrackSearch from '@/components/shell/TrackSearch';
import s from './Profile.module.css';

export default function ShelvesTab() {
  const { shelves, library, toggleTrack } = useShelves();
  const [openId, setOpenId] = useState<string | null>(null);
  const open = shelves.find(sh => sh.id === openId);
  const tracksOf = (ids: string[]) => ids.map(id => library.find(t => t.id === id)!);
  return (
    <>
      {shelves.map(sh => (
        <button type="button" key={sh.id} className={s.entry} onClick={() => setOpenId(sh.id)}>
          <span className={s.covers}>{tracksOf(sh.trackIds).slice(0, 3).map(t => <img key={t.id} src={t.cover} alt="" />)}</span>
          <span><strong>{sh.title}</strong><br /><span className={s.muted}>{sh.subtitle}</span><br /><small>{sh.trackIds.length} tracks →</small></span>
        </button>
      ))}
      {open && (
        <Sheet title={open.title} onClose={() => setOpenId(null)}>
          {!open.trackIds.length && <p>this shelf is empty. add a track below.</p>}
          {tracksOf(open.trackIds).map(t => (
            <div key={t.id} className={s.row}>
              <span>{t.title} — {t.artist}</span>
              <button type="button" aria-label={`remove ${t.title}`} onClick={() => toggleTrack(open.id, t)}>✕</button>
            </div>
          ))}
          <div className={s.field}><TrackSearch onPick={t => { if (!open.trackIds.includes(t.id)) toggleTrack(open.id, t); }} /></div>
          <select className={s.add} aria-label="add a track" value="" onChange={e => toggleTrack(open.id, library.find(t => t.id === e.target.value)!)}>
            <option value="" disabled>+ add a track</option>
            {library.filter(t => !open.trackIds.includes(t.id)).map(t => <option key={t.id} value={t.id}>{t.title} — {t.artist}</option>)}
          </select>
        </Sheet>
      )}
    </>
  );
}
