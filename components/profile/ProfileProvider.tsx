'use client';
import { createContext, useContext, useState, type ReactNode } from 'react';
import { samplePages } from '@/lib/sample/studio';
import { sampleLogs } from '@/lib/sample/feed';
import { currentUser } from '@/lib/sample/user';
import { catalog } from '@/lib/sample/postcards';

// Profile look and pins, kept across tabs. In memory until Supabase.
function useProfileState() {
  const [banner, setBanner] = useState<'floral' | 'grid' | 'sunset'>('floral');
  const [bannerImage, setBannerImage] = useState<string | null>(null);
  const [bioFont, setBioFont] = useState('Newsreader');
  const [player, setPlayer] = useState<'vinyl' | 'box'>('vinyl');
  const [top5, setTop5] = useState<'square' | 'vinyl'>('square');
  const [socials, setSocials] = useState<Record<string, string>>({ instagram: '', tiktok: '', soundcloud: '', 'youtube / x': '' });
  const [interests, setInterests] = useState([['🧶', 'crocheting'], ['🎬', 'psychological thrillers'], ['🎨', 'portrait painting'], ['🌙', 'late night drives'], ['📖', 'slam poetry']].map(([emoji, label]) => ({ emoji, label, on: true })));
  const [pages, setPages] = useState(samplePages);
  const [logs, setLogs] = useState(sampleLogs); // shared by the feed and profile
  const [me, setMe] = useState({ name: 'Lyna', username: 'evelyna', bio: 'here for the yearning & late night static. 🥀 /* ｡ archiving songs that feel like rain on train windows.', avatar: currentUser.avatar });
  const [prefs, setPrefs] = useState<Record<string, boolean>>({});
  const [shelfSpin, setShelfSpin] = useState(true);
  const [topTracks, setTopTracks] = useState(catalog.slice(0, 5));
  return { topTracks, setTopTracks, me, setMe, prefs, setPrefs, shelfSpin, setShelfSpin, logs, setLogs, pages, setPages, banner, setBanner, bannerImage, setBannerImage, bioFont, setBioFont, player, setPlayer, top5, setTop5, socials, setSocials, interests, setInterests };
}
const Ctx = createContext<ReturnType<typeof useProfileState> | null>(null);
export function ProfileProvider({ children }: { children: ReactNode }) {
  return <Ctx.Provider value={useProfileState()}>{children}</Ctx.Provider>;
}
export function useProfile() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useProfile needs ProfileProvider');
  return v;
}
