'use client';
import { useState, type FormEvent } from 'react';
import { useProfile } from '@/components/profile/ProfileProvider';
import SettingsSheet from '@/components/profile/SettingsSheet';
import { SocialsSheet, TweakSheet } from '@/components/profile/ProfileSheets';
import Eq from '@/components/player/Eq';
import { usePlayer } from '@/components/player/PlayerProvider';
import SlotEditor from '@/components/shell/SlotEditor';
import Sheet from '@/components/shell/Sheet';
import s from '@/components/profile/Profile.module.css';
import LogsTab from '@/components/profile/LogsTab';
import ShelvesTab from '@/components/profile/ShelvesTab';
import Studio from '@/components/studio/Studio';
import { useTheme } from '@/components/theme/ThemeProvider';
import { fontFamily } from '@/lib/fontOptions';
import banners from '@/styles/banners.module.css';
import paper from '@/styles/textures.module.css';

const tabs = ['scrapbook', 'logs', 'shelves'] as const;

export default function Page() {
  const p = useProfile();
  const { track, playing, play } = usePlayer();
  const [editTop, setEditTop] = useState(false);
  const { texture } = useTheme();
  const [sheet, setSheet] = useState<'tweak' | 'settings' | 'socials' | null>(null);
  const [tab, setTab] = useState<(typeof tabs)[number]>('scrapbook');
  const [spinning, setSpinning] = useState(false);
  const [pin, setPin] = useState('');
  const [emoji, setEmoji] = useState('🧶');
  const close = () => setSheet(null);
  const addPin = (e: FormEvent) => {
    e.preventDefault();
    const label = pin.trim();
    if (label && !p.interests.some(i => i.label === label)) p.setInterests([...p.interests, { emoji, label, on: !!emoji.trim() }]);
    setPin('');
  };
  return (
    <div className={`${paper[texture]} ${s.page}`}>
      <div className={`${s.banner} ${banners[p.banner]}`} style={p.bannerImage ? { background: `url(${p.bannerImage}) center / cover` } : undefined}>
        <div className={s.fade} />
        <div className={s.tools}>
          <button type="button" onClick={() => setSheet('tweak')}>tweak</button>
          <button type="button" onClick={() => setSheet('settings')} aria-label="settings">⚙</button>
        </div>
      </div>
      <div className={s.body}>
        <div className={s.row}>
          <img className={s.avatar} src={p.me.avatar} alt="" />
          <button type="button" className={`${s.spin} ${p.player === 'box' ? s.box : ''}`} aria-pressed={spinning} onClick={() => setSpinning(!spinning)}>
            <span className={s.disc} style={{ animationPlayState: spinning ? 'running' : 'paused' }} aria-hidden />
            <span><small>{p.player === 'box' ? 'music playing' : 'now spinning'}</small><br />a car, a torch, a death — tøp</span>
          </button>
        </div>
        <div>
          <h1>{p.me.name}</h1>
          <p className={s.muted}>@{p.me.username} • she/her • ✦ supporter</p>
        </div>
        <p style={{ fontFamily: fontFamily(p.bioFont), fontSize: 15 }}>{p.me.bio}</p>
        <div className={s.chips}>
          {Object.entries(p.socials).filter(([, v]) => v).map(([k, v]) => <span key={k}>{k}: {v}</span>)}
          <button type="button" onClick={() => setSheet('socials')}>+ socials</button>
        </div>
        <p><strong>428</strong> logs • <strong>12</strong> mixtapes • <strong>86</strong> resonations</p>

        <section className={s.card}>
          <h2><small>beyond music</small><br />interest board</h2>
          <div className={s.chips}>
            {p.interests.map(i => (
              <span key={i.label}>
                <button type="button" aria-pressed={i.on} title="show or hide emoji" onClick={() => p.setInterests(p.interests.map(x => x === i ? { ...x, on: !x.on, emoji: x.emoji || emoji || '✦' } : x))}>{i.on && `${i.emoji} `}{i.label}</button>
                <button type="button" aria-label={`remove ${i.label}`} onClick={() => p.setInterests(p.interests.filter(x => x !== i))}>✕</button>
              </span>
            ))}
          </div>
          <form onSubmit={addPin} className={s.row}>
            <input className={s.emoji} aria-label="emoji (leave empty for none)" maxLength={8} value={emoji} onChange={e => setEmoji(e.target.value)} placeholder="☺" />
            <input aria-label="interest" maxLength={28} value={pin} onChange={e => setPin(e.target.value)} placeholder="film photography" />
            <button type="submit">pin</button>
          </form>
        </section>

        <button type="button" onClick={() => setSheet('tweak')}>fluttershy Pro • $4/mo, unlocks →</button>

        <section className={s.card}>
          <div className={s.row}><h2>Top 5 Resonated</h2><button type="button" onClick={() => setEditTop(true)}>edit</button><button type="button" onClick={() => p.setTop5(p.top5 === 'square' ? 'vinyl' : 'square')}>{p.top5 === 'square' ? 'show vinyl' : 'show square'}</button></div>
          <ol className={s.top}>
            {p.topTracks.map((t, i) => (
              <li key={t.id}>
                <button type="button" onClick={() => play(t)} aria-label={`play ${t.title}`} style={{ position: 'relative', padding: 0, border: 0, width: '100%', display: 'block' }}>
                  <img className={p.top5 === 'vinyl' ? s.round : ''} src={t.cover} alt="" />
                  {track?.id === t.id && <Eq playing={playing} />}
                </button>
                <p title={`${t.title}, ${t.artist}`}>{t.title}</p>
                <small>#{i + 1}</small>
              </li>
            ))}
          </ol>
        </section>

        <div className={s.tabs}>{tabs.map(t => <button type="button" key={t} aria-pressed={t === tab} onClick={() => setTab(t)}>{t}</button>)}</div>
        {tab === 'scrapbook' && <Studio />}
        {tab === 'logs' && <LogsTab />}
        {tab === 'shelves' && <ShelvesTab />}
      </div>
      {editTop && <Sheet title="edit your top 5" onClose={() => setEditTop(false)}><SlotEditor tracks={p.topTracks} onChange={p.setTopTracks} /></Sheet>}
      {sheet === 'tweak' && <TweakSheet onClose={close} />}
      {sheet === 'settings' && <SettingsSheet onClose={close} />}
      {sheet === 'socials' && <SocialsSheet onClose={close} />}
    </div>
  );
}
