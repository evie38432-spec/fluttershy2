import type { Texture } from '@/lib/theme/presets';
const img = (id: string) => `https://images.unsplash.com/photo-${id}?w=300&auto=format&fit=crop&q=80`;
export type Item = { id: string; kind: 'polaroid' | 'video' | 'sticker' | 'note'; x: number; y: number; scale: number; content: string; label: string; font?: string; rot?: number; zoom?: number; shape?: 'wide' | 'square' | 'tall' };
export type ScrapPage = { id: string; bg: string; texture: Texture; items: Item[] };
const it = (id: string, kind: Item['kind'], x: number, y: number, content: string, label: string): Item => ({ id, kind, x, y, scale: 1, content, label });
export const samplePages: ScrapPage[] = [
  { id: 'page-1', bg: '', texture: 'plain', items: [it('sb-1', 'polaroid', 24, 20, img('1514525253161-7a46d19cd819'), 'night rotation'), it('sb-2', 'sticker', 185, 34, '💿', 'vinyl'), it('sb-3', 'sticker', 240, 125, '🎀', 'bow'), it('sb-4', 'sticker', 125, 198, '✦', 'star')] },
  { id: 'page-2', bg: '', texture: 'grid', items: [it('sb-201', 'polaroid', 145, 32, img('1507525428034-b723cf961d3e'), 'coastal static'), it('sb-202', 'sticker', 36, 55, '📼', 'cassette'), it('sb-203', 'sticker', 64, 185, '♡', 'heart')] },
  { id: 'page-3', bg: '', texture: 'dots', items: [it('sb-301', 'sticker', 48, 42, '✨', 'sparkle'), it('sb-302', 'sticker', 195, 165, '💿', 'vinyl')] },
];
export const picks = ([
  ['crocheting', 'Pinterest', 'pastel yarn ball', '1584992236310-6dedddc1d430'],
  ['psychological thrillers', 'GIPHY', 'noir neon hallway', '1517604931442-7e0c8ed2963c'],
  ['portrait painting', 'Pinterest', 'canvas & brushes', '1513364776144-60967b0f800f'],
  ['late night drives', 'GIPHY', 'midnight city taillights', '1503376780353-7e6692767b70'],
  ['slam poetry', 'Pinterest', 'typewriter lyric page', '1455390582262-044cdec277a8'],
] as const).map(([keyword, source, title, id]) => ({ keyword, source, title, photo: img(id) }));
