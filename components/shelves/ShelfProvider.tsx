'use client';
import { catalog } from '@/lib/sample/postcards';
import type { Track } from '@/lib/sample/shelf';
import { createContext, useContext, useState, type ReactNode } from 'react';

// Your semi-playlist shelves, shared across tabs. In memory until Supabase.
const initial = [
  { id: 'shelf-1', title: 'songs that feel like static', subtitle: 'hazy loops and tape hiss', trackIds: ['t1', 't6', 't2'] },
  { id: 'shelf-2', title: 'rainy window yearning', subtitle: 'for slow, grey afternoons', trackIds: ['t3', 't4', 't5'] },
];

function useShelfState() {
  const [shelves, setShelves] = useState(initial);
  const [library, setLibrary] = useState<Track[]>(catalog);
  const toggleTrack = (shelfId: string, track: Track) => {
    setLibrary(list => list.some(t => t.id === track.id) ? list : [...list, track]);
    setShelves(list => list.map(s => s.id !== shelfId ? s : {
    ...s, trackIds: s.trackIds.includes(track.id) ? s.trackIds.filter(t => t !== track.id) : [...s.trackIds, track.id],
    }));
  };
  return { shelves, library, toggleTrack };
}

const Ctx = createContext<ReturnType<typeof useShelfState> | null>(null);
export function ShelfProvider({ children }: { children: ReactNode }) {
  return <Ctx.Provider value={useShelfState()}>{children}</Ctx.Provider>;
}
export function useShelves() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useShelves needs ShelfProvider');
  return v;
}
