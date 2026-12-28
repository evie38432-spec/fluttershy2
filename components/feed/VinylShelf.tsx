'use client';
import { useEffect, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { DndContext, KeyboardSensor, MouseSensor, TouchSensor, closestCenter, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { SortableContext, arrayMove, horizontalListSortingStrategy, sortableKeyboardCoordinates, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { type Shelf, type Track } from '@/lib/sample/shelf';
import { currentUser } from '@/lib/sample/user';
import { useProfile } from '@/components/profile/ProfileProvider';
import s from './VinylShelf.module.css';

function Sleeve({ track, spin, active, canReorder, onPlay }: { track: Track; spin: boolean; active: boolean; canReorder: boolean; onPlay: () => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: track.id, disabled: !canReorder });
  return (
    <li ref={setNodeRef} className={s.slot} style={{ transform: CSS.Translate.toString(transform), transition, zIndex: isDragging ? 3 : active ? 2 : 1 }}>
      <motion.span aria-hidden className={s.slide} initial={false} animate={{ x: active ? 22 : -14, opacity: active ? 1 : 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
        <motion.span className={s.disc} animate={{ rotate: active ? 360 : 0 }} transition={active ? { duration: 4.5, ease: 'linear', repeat: Infinity } : { duration: 0.3 }} />
      </motion.span>
      <button type="button" className={s.sleeve} {...(canReorder ? { ...attributes, ...listeners } : {})} onClick={onPlay} aria-pressed={active} aria-label={`${track.title} by ${track.artist}`}>
        <img src={track.cover} alt="" draggable={false} />
        {!active && <span aria-hidden className={`${s.peek} ${spin ? s.spinning : ''}`} />}
      </button>
    </li>
  );
}

export default function VinylShelf({ shelf, playing, onStart }: { shelf: Shelf; playing: string | null; onStart: () => void }) {
  const { shelfSpin, setShelfSpin } = useProfile();
  const [tracks, setTracks] = useState(shelf.tracks);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(0);
  const [saved, setSaved] = useState<string[]>([]);
  const isOwn = shelf.curator === currentUser.shelfName;
  const active = tracks.find(t => t.id === activeId);

  // Simulated 30s preview; no audio until official embeds are added.
  useEffect(() => {
    if (!activeId) return;
    const timer = setInterval(() => setSeconds(n => n + 1), 1000);
    return () => clearInterval(timer);
  }, [activeId]);
  useEffect(() => { if (seconds >= 30) setActiveId(null); }, [seconds]);

  // Only one shelf previews at a time.
  useEffect(() => { if (playing !== shelf.id) setActiveId(null); }, [playing, shelf.id]);
  const play = (id: string) => { onStart(); setSeconds(0); setActiveId(activeId === id ? null : id); };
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
        </div>
        <h2 className={s.title}>{shelf.title}</h2>
        <DndContext id={shelf.id} sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
          <SortableContext items={tracks} strategy={horizontalListSortingStrategy}>
            <ul className={s.row}>{tracks.map(t => <Sleeve key={t.id} spin={shelfSpin} track={t} active={t.id === activeId} canReorder={isOwn} onPlay={() => play(t.id)} />)}</ul>
          </SortableContext>
        </DndContext>
        <div className={s.ledge} />
        {active ? (
          <div className={s.player}>
            <div className={s.info}>
              <p className={s.meta}>30s preview, {seconds}s</p>
              <p className={s.now}>{active.title} — {active.artist}</p>
              <progress className={s.bar} max={30} value={seconds} />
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
