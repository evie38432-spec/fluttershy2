import { catalog } from './postcards';
const img = (id: string) => `https://images.unsplash.com/photo-${id}?w=120&auto=format&fit=crop&q=80`;
export const avatars: Record<string, string> = {
  maya: img('1517841905240-472988babdf9'), jules: img('1539571696357-5a69c17a67c6'),
  melo: img('1534528741775-53994a69daeb'), lyna: img('1534528741775-53994a69daeb'),
};
export const details: Record<string, { album: string; pin: string }> = {
  t1: { album: 'ghetto cupid', pin: '▶ 01:18' }, t2: { album: 'Blonde', pin: '▶ 02:51' },
  t3: { album: 'Ultraviolence', pin: '▶ 01:55' }, t4: { album: 'Vessel', pin: '▶ 02:10' },
  t5: { album: 'Cry Baby', pin: '▶ 01:36' }, t6: { album: '', pin: '▶ 00:45' },
};
const spin = (id: string, addedBy: string) => ({ ...catalog.find(t => t.id === id)!, ...details[id], addedBy });
export type Message = { user: string; time: string; text: string };
export const sampleRooms = [
  { id: 'room-1', name: 'late night rotations', vibe: 'headphones & quiet chat', members: ['maya', 'jules', 'melo', 'lyna'], spinning: spin('t1', '@evelyna'),
    messages: [{ user: 'maya', time: '2m ago', text: 'the guitar tone on this intro feels so warm' }, { user: 'jules', time: '1m ago', text: 'fr, adding this straight to my october shelf' }] as Message[] },
  { id: 'room-2', name: 'concert memories & setlists', vibe: 'tour stories & dream shows', members: ['melo', 'kai', 'lyna'], spinning: spin('t4', '@defnotmel'),
    messages: [{ user: 'melo', time: '5m ago', text: 'hearing vessel tracks live is honestly unmatched' }] as Message[] },
  { id: 'room-3', name: 'study desk & rain', vibe: 'ambient & acoustic focus', members: ['maya', 'lyna'], spinning: spin('t2', '@mayarchives'),
    messages: [{ user: 'maya', time: '8m ago', text: 'lamp on, tea warm, zero rush tonight' }] as Message[] },
];
