'use client';
import Sheet from '@/components/shell/Sheet';
import { useToast } from '@/components/shell/Toast';
import { useTheme } from '@/components/theme/ThemeProvider';
import { textures, themePresets } from '@/lib/theme/presets';
import { useProfile } from './ProfileProvider';
import s from './Profile.module.css';

function Choices<T extends string>({ label, options, value, onPick }: { label: string; options: readonly T[]; value: T | null; onPick: (v: T) => void }) {
  return (
    <fieldset className={s.choices}>
      <legend>{label}</legend>
      {options.map(o => <button type="button" key={o} aria-pressed={o === value} onClick={() => onPick(o)}>{o}</button>)}
    </fieldset>
  );
}

function ThemePicker() {
  const { hex, isPro, setTheme, togglePro } = useTheme();
  const toast = useToast();
  const pick = (next: string) => { if (!setTheme(next)) toast('✦ Supporter Pass unlocks that color'); };
  return (
    <>
      <div className={s.row}><span>Supporter Pass ($4/mo)</span><button type="button" onClick={togglePro}>{isPro ? 'active ✓' : 'try it'}</button></div>
      <div className={s.swatches}>
        {themePresets.map(p => <button type="button" key={p.hex} title={p.label} aria-label={p.label + (p.pro ? ', supporter' : '')} aria-pressed={p.hex === hex} style={{ background: p.hex }} onClick={() => pick(p.hex)} />)}
      </div>
      <label className={s.row}>any color ✦<input type="color" value={hex} disabled={!isPro} onChange={e => pick(e.target.value)} /></label>
    </>
  );
}

export function TweakSheet({ onClose }: { onClose: () => void }) {
  const p = useProfile();
  const { isPro, texture, setTexture } = useTheme();
  const toast = useToast();
  return (
    <Sheet title="tweak & express" onClose={onClose}>
      <ThemePicker />
      <Choices label="banner print" options={['floral', 'grid', 'sunset']} value={p.bannerImage ? null : p.banner} onPick={b => { p.setBanner(b); p.setBannerImage(null); }} />
      <label>custom banner image ✦
        <input type="file" accept="image/*" disabled={!isPro} onChange={e => { const f = e.target.files?.[0]; if (f) p.setBannerImage(URL.createObjectURL(f)); }} />
      </label>
      <Choices label="paper texture ✦" options={textures} value={texture} onPick={t => { if (!setTexture(t)) toast('✦ Supporter Pass unlocks textures'); }} />
      <Choices label="bio font" options={['serif', 'pixel', 'mono']} value={p.bioFont} onPick={p.setBioFont} />
      <Choices label="now spinning display" options={['vinyl', 'box']} value={p.player} onPick={p.setPlayer} />
    </Sheet>
  );
}

export function SettingsSheet({ onClose }: { onClose: () => void }) {
  const { hex, setTheme } = useTheme();
  const dark = hex === '#121110';
  return (
    <Sheet title="settings" onClose={onClose}>
      <div className={s.row}><span>light / dark mode</span><button type="button" onClick={() => setTheme(dark ? '#FAF8F6' : '#121110')}>{dark ? 'midnight ink' : 'editorial paper'}</button></div>
      <ThemePicker />
    </Sheet>
  );
}

export function SocialsSheet({ onClose }: { onClose: () => void }) {
  const { socials, setSocials } = useProfile();
  return (
    <Sheet title="social tags" onClose={onClose}>
      {Object.entries(socials).map(([name, handle]) => (
        <label key={name} className={s.field}>{name}<input maxLength={30} value={handle} placeholder="@handle" onChange={e => setSocials({ ...socials, [name]: e.target.value })} /></label>
      ))}
      <button type="button" onClick={onClose}>done</button>
    </Sheet>
  );
}
