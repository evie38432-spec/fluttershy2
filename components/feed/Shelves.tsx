'use client';
import { useState } from 'react';
import Sheet from '@/components/shell/Sheet';
import { useToast } from '@/components/shell/Toast';
import SlotEditor from '@/components/shell/SlotEditor';
import { sampleShelf, type Shelf } from '@/lib/sample/shelf';
import { currentUser } from '@/lib/sample/user';
import VinylShelf from './VinylShelf';
import s from './Feed.module.css';

function Builder({ shelf, onClose, onSave }: { shelf?: Shelf; onClose: () => void; onSave: (shelf: Shelf) => void }) {
  const [title, setTitle] = useState(shelf?.title ?? '');
  const [tracks, setTracks] = useState(shelf?.tracks ?? []);
  const toast = useToast();
  const save = () => {
    if (!title.trim() || tracks.length !== 5) return toast('add a title and exactly 5 tracks');
    onSave({ id: shelf?.id ?? `vs-${Date.now()}`, curator: currentUser.shelfName, title: title.trim(), tracks });
  };
  return (
    <Sheet title={shelf ? 'edit your shelf' : 'build a 5-track shelf'} onClose={onClose}>
      <div className={s.form}>
        <input aria-label="shelf title" maxLength={60} value={title} onChange={e => setTitle(e.target.value)} placeholder="name your shelf" />
        <SlotEditor tracks={tracks} onChange={setTracks} />
        <button type="button" className={s.primary} onClick={save}>save shelf</button>
      </div>
    </Sheet>
  );
}

export default function Shelves() {
  const [shelves, setShelves] = useState<Shelf[]>([sampleShelf]);
  const [building, setBuilding] = useState<Shelf | 'new' | null>(null);
  const toast = useToast();
  return (
    <>
      <div className={s.chips}><button type="button" onClick={() => setBuilding('new')}>+ 5-track shelf</button></div>
      {shelves.map(shelf => <VinylShelf key={shelf.id + shelf.tracks.map(t => t.id).join()} shelf={shelf} onEdit={() => setBuilding(shelf)} />)}
      {building && <Builder shelf={building === 'new' ? undefined : building} onClose={() => setBuilding(null)} onSave={shelf => { setShelves(list => list.some(x => x.id === shelf.id) ? list.map(x => x.id === shelf.id ? shelf : x) : [shelf, ...list]); setBuilding(null); toast('shelf saved'); }} />}
    </>
  );
}
