const img = (id: string) => `https://images.unsplash.com/photo-${id}?w=200&auto=format&fit=crop&q=80`;
export type Track = { id: string; title: string; artist: string; cover: string; album?: string; preview?: string };
export type Shelf = { id: string; curator: string; title: string; tracks: Track[] };
export const sampleShelf: Shelf = {
  id: 'vs-1',
  curator: 'maya',
  title: '5 tracks for foggy bus windows',
  tracks: [
    { id: 't1', title: 'rose', artist: 'jaydes', cover: img('1614613535308-eb5fbd3d2c17') },
    { id: 't2', title: 'White Ferrari', artist: 'Frank Ocean', cover: img('1493225457124-a3eb161ffa5f') },
    { id: 't3', title: 'The Other Woman', artist: 'Lana Del Rey', cover: img('1459749411175-04bf5292ceea') },
    { id: 't4', title: 'a car, a torch, a death', artist: 'Twenty One Pilots', cover: img('1518609878373-06d740f60d8b') },
    { id: 't5', title: 'Training Wheels', artist: 'Melanie Martinez', cover: img('1507838153414-b4b713387a76') },
  ],
};
