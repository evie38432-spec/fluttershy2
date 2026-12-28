'use client';
import { createContext, useContext, useState, type ReactNode } from 'react';
import { sampleRooms } from '@/lib/sample/rooms';

// Keeps your room, chat and playback when you switch tabs.
function useRoomState() {
  const [rooms, setRooms] = useState(sampleRooms);
  const [joinedId, setJoinedId] = useState<string | null>(null);
  const [playing, setPlaying] = useState(true);
  const room = rooms.find(r => r.id === joinedId);
  const post = (text: string, spinning?: (typeof sampleRooms)[number]['spinning']) =>
    setRooms(list => list.map(r => r.id !== joinedId ? r : { ...r, spinning: spinning ?? r.spinning, messages: [...r.messages, { user: 'lyna', time: 'just now', text }] }));
  const join = (id: string | null) => { setJoinedId(id); setPlaying(true); };
  // Story replies go to the first room until private DMs exist.
  const reply = (text: string) => setRooms(list => list.map((r, i) => i ? r : { ...r, messages: [...r.messages, { user: 'lyna', time: 'just now', text }] }));
  return { reply, rooms, room, join, post, playing, setPlaying };
}
const Ctx = createContext<ReturnType<typeof useRoomState> | null>(null);
export function RoomProvider({ children }: { children: ReactNode }) {
  return <Ctx.Provider value={useRoomState()}>{children}</Ctx.Provider>;
}
export function useRoom() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useRoom needs RoomProvider');
  return v;
}
