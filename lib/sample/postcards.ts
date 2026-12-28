import { sampleShelf, type Track } from './shelf';
export const friends = ['Melo', 'Maya', 'Jules', 'Kai'];
export const catalog: Track[] = [...sampleShelf.tracks, { id: 't6', title: 'nothing like uuu', artist: 'Nettspend', cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=200&auto=format&fit=crop&q=80' }];
export type Postcard = { id: string; direction: 'incoming' | 'outgoing'; friend: string; avatar: string; track: Track; note: string; saved: boolean };
export const samplePostcards: Postcard[] = [{
  id: 'pc-1', direction: 'incoming', friend: 'Melo', saved: false, track: catalog[1],
  avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
  note: 'heard this bridge on the bus and immediately thought of you',
}];
export type { Track };
