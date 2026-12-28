'use client';
import { useState } from 'react';
import MediaLink from '@/components/shell/MediaLink';
import Sheet from '@/components/shell/Sheet';
import { useToast } from '@/components/shell/Toast';
import { useProfile } from './ProfileProvider';
import { ThemePicker } from './ProfileSheets';
import s from './Profile.module.css';

const sections = ['Account', 'Profile', 'Privacy', 'Notifications', 'Display & theme'] as const;
const switches = {
  Privacy: ['private account', 'only friends can send postcards', 'hide my listening activity'],
  Notifications: ['new postcards', 'messages', 'resonations', 'room invites'],
};

export default function SettingsSheet({ onClose }: { onClose: () => void }) {
  const p = useProfile();
  const toast = useToast();
  const [section, setSection] = useState<(typeof sections)[number] | null>(null);
  const [url, setUrl] = useState('');
  const text = (label: string, key: 'name' | 'username' | 'bio', max: number) => (
    <label className={s.field}>{label}<input maxLength={max} value={p.me[key]} onChange={e => p.setMe({ ...p.me, [key]: e.target.value })} /></label>
  );
  return (
    <Sheet title={section ?? 'settings'} onClose={onClose}>
      {section && <button type="button" onClick={() => setSection(null)}>‹ settings</button>}
      {!section && sections.map(n => <button type="button" key={n} className={s.menu} onClick={() => setSection(n)}><span>{n}</span><span>›</span></button>)}
      {section === 'Account' && <>
        <p className={s.muted}>these switch on when login is connected.</p>
        {['email', 'change password', 'sign out', 'delete account'].map(n => <button type="button" key={n} disabled className={s.menu}><span>{n}</span><span>soon</span></button>)}
      </>}
      {section === 'Profile' && <>
        {text('display name', 'name', 30)}{text('username', 'username', 20)}{text('bio', 'bio', 160)}
        <label className={s.field}>avatar<input type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if (f) p.setMe({ ...p.me, avatar: URL.createObjectURL(f) }); }} /></label>
        <MediaLink url={url} onUrl={setUrl} onMedia={m => m.type === 'image' ? p.setMe({ ...p.me, avatar: m.media }) : toast('avatars need a picture')} />
        <p>links</p>
        {Object.entries(p.socials).map(([n, v]) => <label key={n} className={s.field}>{n}<input maxLength={30} value={v} placeholder="@handle" onChange={e => p.setSocials({ ...p.socials, [n]: e.target.value })} /></label>)}
      </>}
      {(section === 'Privacy' || section === 'Notifications') && <>
        <p className={s.muted}>preview only: these take effect once accounts exist.</p>
        {switches[section].map(n => <label key={n} className={s.row}>{n}<input type="checkbox" role="switch" checked={!!p.prefs[n]} onChange={e => p.setPrefs({ ...p.prefs, [n]: e.target.checked })} /></label>)}
      </>}
      {section === 'Display & theme' && <ThemePicker />}
    </Sheet>
  );
}
