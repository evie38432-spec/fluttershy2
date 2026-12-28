'use client';
import Eq from './Eq';
import { usePlayer } from './PlayerProvider';
import s from './Player.module.css';

export default function MiniPlayer() {
  const { track, playing, progress, play, stop } = usePlayer();
  if (!track) return null;
  return (
    <div className={s.bar}>
      <span className={s.art}><img src={track.cover} alt="" /><Eq playing={playing} /></span>
      <p className={s.info}><strong>{track.title}</strong><br />{track.artist}</p>
      <button type="button" onClick={() => play(track)} aria-label={playing ? 'pause' : 'play'}>{playing ? '❚❚' : '▶'}</button>
      <button type="button" onClick={stop} aria-label="stop and close">×</button>
      <span className={s.progress} style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}
