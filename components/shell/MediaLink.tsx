'use client';
import { useState } from 'react';
import { loadMedia, type MediaType } from '@/lib/media';
import { useToast } from './Toast';

type Props = { url: string; onUrl: (v: string) => void; onMedia: (m: { media: string; type: MediaType }) => void };

export default function MediaLink({ url, onUrl, onMedia }: Props) {
  const [busy, setBusy] = useState(false);
  const toast = useToast();
  const use = async () => {
    if (!url.trim() || busy) return;
    setBusy(true);
    try { onMedia(await loadMedia(url)); onUrl(''); }
    catch { toast('use a direct https link to a picture or video'); }
    setBusy(false);
  };
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <input type="url" aria-label="media link" value={url} placeholder="or paste a photo / video link" style={{ flex: 1, minWidth: 0 }}
        onChange={e => onUrl(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); use(); } }} />
      <button type="button" disabled={busy} onClick={use}>{busy ? 'loading…' : 'use link'}</button>
    </div>
  );
}
