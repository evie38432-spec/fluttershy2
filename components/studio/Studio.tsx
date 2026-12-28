'use client';
import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { DndContext, KeyboardSensor, PointerSensor, useDraggable, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { MotionConfig, motion } from 'motion/react';
import { useProfile } from '@/components/profile/ProfileProvider';
import MediaLink from '@/components/shell/MediaLink';
import { useToast } from '@/components/shell/Toast';
import { useTheme } from '@/components/theme/ThemeProvider';
import { picks, type Item, type ScrapPage } from '@/lib/sample/studio';
import { textures, type Texture } from '@/lib/theme/presets';
import { fontFamily, fontOptions } from '@/lib/fontOptions';
import paper from '@/styles/textures.module.css';
import s from './Studio.module.css';

function Piece({ item, selected, onSelect }: { item: Item; selected: boolean; onSelect: () => void }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id: item.id });
  return (
    <button type="button" ref={setNodeRef} {...attributes} {...listeners} onClick={onSelect} aria-label={item.label} aria-pressed={selected} className={`${s.piece} ${s[item.kind]}`}
      style={{ left: `min(${item.x}px, calc(100% - 40px))`, top: item.y, zIndex: selected ? 2 : 1, fontFamily: item.kind === 'note' ? fontFamily(item.font) : undefined, transform: `translate(${transform?.x ?? 0}px, ${transform?.y ?? 0}px) rotate(${item.rot ?? 0}deg) scale(${item.scale})` }}>
      {item.kind === 'polaroid' && <><span className={`${s.crop} ${s[item.shape ?? 'wide']}`}><img src={item.content} alt="" draggable={false} style={{ scale: String(item.zoom ?? 1) }} /></span><span>{item.label}</span></>}
      {item.kind === 'video' && <span className={`${s.crop} ${s[item.shape ?? 'wide']}`}><video src={item.content} muted autoPlay loop playsInline style={{ scale: String(item.zoom ?? 1) }} /></span>}
      {(item.kind === 'sticker' || item.kind === 'note') && item.content}
    </button>
  );
}

export default function Studio() {
  const { pages, setPages, interests } = useProfile();
  const { isPro } = useTheme();
  const toast = useToast();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [url, setUrl] = useState('');
  const [font, setFont] = useState('Caveat');
  const canvas = useRef<HTMLDivElement>(null);
  const page = pages[index];
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { keyboardCodes: { start: ['Space'], end: ['Space'], cancel: ['Escape'] } }),
  );

  const patch = (change: (p: ScrapPage) => Partial<ScrapPage>) => setPages(list => list.map((p, i) => i === index ? { ...p, ...change(p) } : p));
  const patchItem = (id: string, change: (i: Item) => Partial<Item>) => patch(p => ({ items: p.items.map(i => i.id === id ? { ...i, ...change(i) } : i) }));
  const add = (kind: Item['kind'], content: string, label: string, font?: string) => {
    const id = `sb-${Date.now()}`;
    patch(p => ({ items: [...p.items, { id, kind, content, label, font, x: 60 + (p.items.length % 5) * 18, y: 60 + (p.items.length % 5) * 18, scale: 1 }] }));
    setSelected(id);
  };
  const flip = (to: number) => { setIndex(to); setSelected(null); };
  const onDragEnd = ({ active, delta }: DragEndEvent) => {
    const box = canvas.current!;
    const clamp = (v: number, max: number) => Math.max(0, Math.min(max - 40, v));
    patchItem(String(active.id), i => ({ x: clamp(Math.min(i.x, box.clientWidth - 40) + delta.x, box.clientWidth), y: clamp(i.y + delta.y, box.clientHeight) }));
  };
  const resize = (by: number) => {
    if (!selected) return toast('tap a photo, video, note, or sticker first');
    patchItem(selected, i => ({ scale: Math.max(0.5, Math.min(2.5, +(i.scale + by).toFixed(2))) }));
  };
  const current = page.items.find(i => i.id === selected);
  const media = current && (current.kind === 'polaroid' || current.kind === 'video') ? current : null;
  const upload = (e: ChangeEvent<HTMLInputElement>, use: (url: string, file: File) => void) => {
    const file = e.target.files?.[0];
    if (file) use(URL.createObjectURL(file), file);
    e.target.value = '';
  };
  const addNote = (e: FormEvent) => {
    e.preventDefault();
    if (note.trim()) add('note', note.trim(), 'text note', font);
    setNote('');
  };
  const labels = interests.map(i => i.label.toLowerCase());
  const matched = picks.filter(m => labels.includes(m.keyword));

  return (
    <MotionConfig reducedMotion="user">
      <section className={s.studio}>
        <div className={s.row}>
          <button type="button" disabled={index === 0} onClick={() => flip(index - 1)} aria-label="previous page">‹</button>
          <span>page {index + 1} of {pages.length}</span>
          <button type="button" disabled={index === pages.length - 1} onClick={() => flip(index + 1)} aria-label="next page">›</button>
          <button type="button" onClick={() => { setPages(list => [...list, { id: `page-${Date.now()}`, bg: '', texture: 'plain', items: [] }]); flip(pages.length); }}>+ page</button>
        </div>
        <DndContext id="studio" sensors={sensors} onDragStart={e => setSelected(String(e.active.id))} onDragEnd={onDragEnd}>
          <motion.div key={page.id} ref={canvas} className={`${s.canvas} ${paper[page.texture]}`} style={{ originX: 0, transformPerspective: 900, ...(page.bg && { backgroundImage: `url(${page.bg})`, backgroundSize: 'cover' }) }} initial={{ rotateY: -35, opacity: 0.3 }} animate={{ rotateY: 0, opacity: 1 }} transition={{ duration: 0.4 }}>
            {page.items.map(i => <Piece key={i.id} item={i} selected={i.id === selected} onSelect={() => setSelected(i.id)} />)}
          </motion.div>
        </DndContext>
        <div className={s.row}>
          <button type="button" onClick={() => resize(-0.12)} aria-label="smaller">−</button>
          <button type="button" onClick={() => resize(0.12)} aria-label="bigger">+</button>
          <button type="button" disabled={!selected} onClick={() => { patch(p => ({ items: p.items.filter(i => i.id !== selected) })); setSelected(null); }}>remove</button>
        </div>
        {current && <div className={s.wrap}>
          <button type="button" onClick={() => patchItem(current.id, i => ({ rot: (i.rot ?? 0) - 15 }))}>↺ turn</button>
          <button type="button" onClick={() => patchItem(current.id, i => ({ rot: (i.rot ?? 0) + 15 }))}>↻ turn</button>
          {media && <>
            <button type="button" onClick={() => patchItem(media.id, i => ({ shape: i.shape === 'square' ? 'tall' : i.shape === 'tall' ? 'wide' : 'square' }))}>frame: {media.shape ?? 'wide'}</button>
            <label>crop zoom <input type="range" min={1} max={3} step={0.1} value={media.zoom ?? 1} onChange={e => patchItem(media.id, () => ({ zoom: +e.target.value }))} /></label>
          </>}
        </div>}
        <div className={s.wrap}>{[['💿', 'vinyl'], ['✦', 'star'], ['🎀', 'bow'], ['📼', 'cassette'], ['✨', 'sparkle'], ['♡', 'heart']].map(([e, l]) => <button type="button" key={l} aria-label={`add ${l} sticker`} onClick={() => add('sticker', e, l)}>{e}</button>)}</div>
        <form onSubmit={addNote} className={s.row}>
          <input aria-label="text note" maxLength={60} value={note} onChange={e => setNote(e.target.value)} placeholder="write a little note" />
          <button type="submit">add note</button>
        </form>
        <label>note font <select value={font} style={{ fontFamily: fontFamily(font) }} onChange={e => setFont(e.target.value)}>{Object.keys(fontOptions).map(f => <option key={f}>{f}</option>)}</select></label>
        <label>add a polaroid or video clip
          <input type="file" accept="image/*,video/*" onChange={e => upload(e, (url, f) => f.type.startsWith('video/') ? add('video', url, 'video clip') : add('polaroid', url, 'new memory'))} />
        </label>
        <MediaLink url={url} onUrl={setUrl} onMedia={m => m.type === 'video' ? add('video', m.media, 'video clip') : add('polaroid', m.media, 'new memory')} />
        <label>page background
          <input type="file" accept="image/*" onChange={e => upload(e, url => patch(() => ({ bg: url })))} />
        </label>
        <div className={s.row}>
          <label>texture ✦ <select value={page.texture} onChange={e => { const t = e.target.value as Texture; if (t !== 'plain' && !isPro) return toast('✦ Supporter Pass unlocks textures'); patch(() => ({ texture: t })); }}>{textures.map(t => <option key={t}>{t}</option>)}</select></label>
          <button type="button" disabled={!page.bg} onClick={() => patch(() => ({ bg: '' }))}>reset background</button>
        </div>
        <p>✦ picks for your interests</p>
        <div className={s.picks}>
          {(matched.length ? matched : picks).map(m => (
            <button type="button" key={m.title} onClick={() => { if (!isPro) return toast('✦ Pro unlocks interest-matched picks'); add('polaroid', m.photo, `${m.source}: ${m.title}`); }}>
              <img src={m.photo} alt="" />{m.title}
            </button>
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}
