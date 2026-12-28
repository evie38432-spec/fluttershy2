'use client';
import { useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { DndContext, KeyboardSensor, MouseSensor, TouchSensor, closestCenter, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { SortableContext, arrayMove, horizontalListSortingStrategy, sortableKeyboardCoordinates, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { type Shelf, type Track } from '@/lib/sample/shelf';
import { currentUser } from '@/lib/sample/user';
import { useProfile } from '@/components/profile/ProfileProvider';
import Eq from '@/components/player/Eq';
import { usePlayer } from '@/components/player/PlayerProvider';
import s from './VinylShelf.module.css';

function Sleeve({ track, spin, playing, active, canReorder, onPlay }: { track: Track; spin: boolean; playing: boolean; active: boolean; canReorder: boolean; onPlay: () => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: track.id, disabled: !canReorder });
  return (
    <li ref={setNodeRef} className={s.slot} style={{ transform: CSS.Translate.toString(transform), transition, zIndex: isDragging ? 3 : active ? 2 : 1 }}>
      <motion.span aria-hidden className={s.slide} initial={false} animate={{ x: active ? 22 : -14, opacity: active ? 1 : 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
        <motion.span className={s.disc} animate={{ rotate: active && playing ? 360 : 0 }} transition={active && playing ? { duration: 4.5, ease: 'linear', repeat: Infinity } : { duration: 0.3 }} />
      </motion.span>
      <button type="button" className={s.sleeve} {...(canReorder ? { ...attributes, ...listeners } : {})} onClick={onPlay} aria-pressed={active} aria-label={`${track.title} by ${track.artist}`}>
        <img src={track.cover} alt="" draggable={false} />
        {active && <Eq playing={playing} />}
        {!active && <span aria-hidden className={`${s.peek} ${spin ? s.spinning : ''}`} />}
      </button>
    </li>
  );
}

export default function VinylShelf({ shelf, onEdit }: { shelf: Shelf; onEdit?: () => void }) {
  const { shelfSpin, setShelfSpin } = useProfile();
  const [tracks, setTracks] = useState(shelf.tracks);
  const { track: current, playing, play } = usePlayer();
  const [saved, setSaved] = useState<string[]>([]);
  const isOwn = shelf.curator === currentUser.shelfName;
  const active = tracks.find(t => t.id === current?.id);

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates, keyboardCodes: { start: ['Space'], end: ['Space'], cancel: ['Escape'] } }),
  );
  const onDragEnd = ({ active: a, over }: DragEndEvent) => {
    if (!over || a.id === over.id) return;
    setTracks(list => arrayMove(list, list.findIndex(t => t.id === a.id), list.findIndex(t => t.id === over.id)));
  };

  return (
    <MotionConfig reducedMotion="user">
      <section className={s.card}>
        <div className={s.head}>
          <p className={s.meta}>@{shelf.curator}’s 5-track shelf</p>
          <button type="button" aria-pressed={shelfSpin} onClick={() => setShelfSpin(!shelfSpin)}>{shelfSpin ? 'spinning' : 'still'}</button>
          {isOwn && onEdit && <button type="button" onClick={onEdit}>edit</button>}
        </div>
        <h2 className={s.title}>{shelf.title}</h2>
        <DndContext id={shelf.id} sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
          <SortableContext items={tracks} strategy={horizontalListSortingStrategy}>
            <ul className={s.row}>{tracks.map(t => <Sleeve key={t.id} spin={shelfSpin} track={t} active={t.id === current?.id} playing={playing} canReorder={isOwn} onPlay={() => play(t)} />)}</ul>
          </SortableContext>
        </DndContext>
        <div className={s.ledge} />
        {active ? (
          <div className={s.player}>
            <div className={s.info}>
              <p className={s.meta}>{playing ? 'playing preview' : 'paused'}</p>
              <p className={s.now}>{active.title} — {active.artist}</p>
            </div>
            <button type="button" onClick={() => setSaved(v => v.includes(active.id) ? v.filter(x => x !== active.id) : [...v, active.id])}>
              {saved.includes(active.id) ? 'Saved ✓' : '+ Spotify'}
            </button>
          </div>
        ) : <p className={s.hint}>tap a sleeve to slide out the disc{isOwn && ', or hold and drag to reorder'}</p>}
      </section>
    </MotionConfig>
  );
}
