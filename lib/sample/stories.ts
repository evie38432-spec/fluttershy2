const img = (id: string, w = 500) => `https://images.unsplash.com/photo-${id}?w=${w}&auto=format&fit=crop&q=80`;
export type Story = { id: number; user: string; avatar: string; photo: string; song: string; artist: string; caption: string };
export const sampleStories: Story[] = [
  { id: 1, user: 'maya', avatar: img('1517841905240-472988babdf9', 150), photo: img('1514525253161-7a46d19cd819'), song: 'rose', artist: 'jaydes', caption: 'walking home in the mist with this on loop' },
  { id: 2, user: 'jules', avatar: img('1539571696357-5a69c17a67c6', 150), photo: img('1507525428034-b723cf961d3e'), song: 'White Ferrari', artist: 'Frank Ocean', caption: '2:51 hits every single time' },
  { id: 3, user: 'melo', avatar: img('1534528741775-53994a69daeb', 150), photo: img('1459749411175-04bf5292ceea'), song: 'The Other Woman', artist: 'Lana Del Rey', caption: 'lamp on, tea warm, vinyl spinning' },
];
