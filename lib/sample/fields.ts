import { catalog } from './postcards';
const track = (title: string) => catalog.find(t => t.title === title)!;
const item = (title: string, reason: string) => ({ ...track(title), reason });
export const pockets = [
  { id: 'velvet-static', name: 'velvet static', tag: 'because you logged jaydes', description: 'hazy bedroom guitars, lo-fi drums, and warm late-night tape hiss curated from listeners with your overlap.', tracks: [item('rose', '94% taste match with @evelyna'), item('nothing like uuu', 'trending in underground shelves')] },
  { id: 'midnight-piano', name: 'midnight piano & strings', tag: 'because you pinned Lana Del Rey', description: 'cinematic ballads and melancholic piano chords for slow walks and dim bedroom lamps.', tracks: [item('The Other Woman', 'spun by 4 friends tonight'), item('White Ferrari', 'top resonated in dreamy')] },
  { id: 'porcelain-pop', name: 'porcelain daydream', tag: 'soft alt-pop & nostalgia', description: 'delicate music-box melodies and pastel-tinted storytelling.', tracks: [item('Training Wheels', 'matches your cry baby shelf'), item('a car, a torch, a death', 'currently your now spinning')] },
];
