'use client';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { useToast } from '@/components/shell/Toast';
import type { Track } from '@/lib/sample/shelf';

type Player = { track: Track | null; playing: boolean; progress: number; play: (t: Track) => void; stop: () => void };
const Ctx = createContext<Player | null>(null);

// One audio element for the whole app, so nothing ever plays out of sight.
export function PlayerProvider({ children }: { children: ReactNode }) {
  const audio = useRef<HTMLAudioElement>(null);
  const request = useRef('');
  const [track, setTrack] = useState<Track | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const toast = useToast();

  const stop = () => {
    request.current = '';
    audio.current?.pause();
    audio.current?.removeAttribute('src');
    setTrack(null); setPlaying(false); setProgress(0);
  };
  const start = () => audio.current?.play().catch(() => setPlaying(false));
  const play = async (t: Track) => {
    const el = audio.current!;
    if (track?.id === t.id && el.getAttribute('src')) { if (el.paused) start(); else el.pause(); return; }
    stop();
    request.current = t.id;
    setTrack(t);
    let src = t.preview;
    if (!src) {
      try {
        const { results } = await (await fetch(`/api/music-search?q=${encodeURIComponent(`${t.title} ${t.artist}`)}`)).json();
        src = results.find((r: Track) => r.preview && r.title.toLowerCase().includes(t.title.toLowerCase()) && r.artist.toLowerCase().includes(t.artist.toLowerCase()))?.preview;
      } catch { /* handled below */ }
    }
    if (request.current !== t.id) return;
    if (!src) { stop(); return toast('no preview for this track'); }
    el.src = src;
    start();
  };
  useEffect(() => () => audio.current?.pause(), []);

  return (
    <Ctx.Provider value={{ track, playing, progress, play, stop }}>
      {children}
      <audio ref={audio} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={stop}
        onTimeUpdate={e => setProgress(e.currentTarget.currentTime / (e.currentTarget.duration || 30))} />
    </Ctx.Provider>
  );
}
export function usePlayer() {
  const v = useContext(Ctx);
  if (!v) throw new Error('usePlayer needs PlayerProvider');
  return v;
}
