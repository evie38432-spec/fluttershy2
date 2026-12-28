'use client';
import Sheet from '@/components/shell/Sheet';
import { useToast } from '@/components/shell/Toast';
import { useShelves } from '@/components/shelves/ShelfProvider';
import type { Track } from '@/lib/sample/shelf';
import s from './Fields.module.css';

export default function ShelfPicker({ track, onClose }: { track: Track; onClose: () => void }) {
  const { shelves, toggleTrack } = useShelves();
  const toast = useToast();
  return (
    <Sheet title={`shelve “${track.title}”`} onClose={onClose}>
      {shelves.map(shelf => {
        const on = shelf.trackIds.includes(track.id);
        return (
          <button type="button" key={shelf.id} className={s.choice} aria-pressed={on} onClick={() => { toggleTrack(shelf.id, track); toast(`${on ? 'removed from' : 'added to'} ${shelf.title}`); }}>
            <span>{shelf.title} ({shelf.trackIds.length})</span><span>{on ? '✓' : '+'}</span>
          </button>
        );
      })}
    </Sheet>
  );
}
