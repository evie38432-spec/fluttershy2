'use client';
import { useState, type FormEvent } from 'react';
import Sheet from '@/components/shell/Sheet';
import { useToast } from '@/components/shell/Toast';
import { catalog } from '@/lib/sample/postcards';
import { sampleShelf, type Shelf } from '@/lib/sample/shelf';
import { currentUser } from '@/lib/sample/user';
import VinylShelf from './VinylShelf';
import s from './Feed.module.css';

function Builder({ onClose, onBuild }: { onClose: () => void; onBuild: (shelf: Shelf) => void }) {
  const [title, setTitle] = useState('');
  const [picks, setPicks] = useState(catalog.slice(0, 5).map(t => t.id));
  const toast = useToast();
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    if (picks.length !== 5) return toast('pick exactly 5 tracks for your shelf');
    onBuild({ id: `vs-${Date.now()}`, curator: currentUser.shelfName, title: title.trim(), tracks: catalog.filter(t => picks.includes(t.id)) });
  };
  return (
    <Sheet title="build a 5-track shelf" onClose={onClose}>
      <form onSubmit={submit} className={s.form}>
        <input aria-label="shelf title" required maxLength={60} value={title} onChange={e => setTitle(e.target.value)} placeholder="name your shelf" />
        <small>{picks.length} of 5 picked</small>
        {catalog.map(t => (
          <label key={t.id} className={s.pick}>
            <input type="checkbox" checked={picks.includes(t.id)} onChange={() => setPicks(p => p.includes(t.id) ? p.filter(x => x !== t.id) : [...p, t.id])} />
            <img src={t.cover} alt="" />{t.title} — {t.artist}
          </label>
        ))}
        <button type="submit" className={s.primary}>place shelf on feed</button>
      </form>
    </Sheet>
  );
}

export default function Shelves() {
  const [shelves, setShelves] = useState<Shelf[]>([sampleShelf]);
  const [playing, setPlaying] = useState<string | null>(null);
  const [building, setBuilding] = useState(false);
  const toast = useToast();
  return (
    <>
      <div className={s.chips}><button type="button" onClick={() => setBuilding(true)}>+ 5-track shelf</button></div>
      {shelves.map(shelf => <VinylShelf key={shelf.id} shelf={shelf} playing={playing} onStart={() => setPlaying(shelf.id)} />)}
      {building && <Builder onClose={() => setBuilding(false)} onBuild={shelf => { setShelves(list => [shelf, ...list]); setBuilding(false); toast('placed your shelf on the feed!'); }} />}
    </>
  );
}
