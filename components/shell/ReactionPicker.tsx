'use client';
import { useState } from 'react';

const moods: [RegExp, string[]][] = [
  [/rain|fog|grey|mist/i, ['🌧️', '🌫️', '☕', '🕯️']],
  [/night|midnight|late|moon/i, ['🌙', '🌌', '🕯️', '🚗']],
  [/car|drive|train|bus|road/i, ['🚗', '🛣️', '🌃', '🪟']],
  [/sad|cry|other woman|alone|miss|death/i, ['🥀', '🥲', '🫂', '🕯️']],
  [/love|heart|rose|soft/i, ['🌹', '🎀', '💌', '🫶']],
  [/dream|white|sea|ocean|sun/i, ['☁️', '🌊', '✨', '🐚']],
  [/static|underground|guitar|loop|tape/i, ['📼', '🎸', '⚡', '🖤']],
];
export function suggest(text: string) {
  const found = moods.filter(([re]) => re.test(text)).flatMap(([, e]) => e.slice(0, 2));
  return [...new Set([...found, '💿', '✨', '🫶', '🔁', '🥹'])].slice(0, 5);
}

export default function ReactionPicker({ text, value, onPick }: { text: string; value?: string; onPick: (emoji: string) => void }) {
  const [custom, setCustom] = useState('');
  const add = () => { if (/\p{Extended_Pictographic}/u.test(custom)) { onPick(custom.trim()); setCustom(''); } };
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, alignItems: 'center' }}>
      {suggest(text).map(e => <button type="button" key={e} aria-pressed={value === e} onClick={() => onPick(e)} style={{ padding: '4px 8px', outline: value === e ? '2px solid var(--accent-ink)' : undefined }}>{e}</button>)}
      <input aria-label="any emoji" value={custom} maxLength={8} placeholder="☺" onChange={e => setCustom(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); add(); } }} style={{ width: 44, font: '16px sans-serif', textAlign: 'center', borderRadius: 99, border: '1px solid var(--border-hairline)' }} />
      <button type="button" aria-label="react with my emoji" onClick={add}>+</button>
    </div>
  );
}
