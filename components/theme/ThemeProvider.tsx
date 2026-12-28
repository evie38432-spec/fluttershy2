'use client';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { deriveTokens } from '@/lib/theme/deriveTokens';
import { themePresets, type Texture } from '@/lib/theme/presets';

function useThemeState() {
  const [hex, setHex] = useState<string>('#FAF8F6');
  const [isPro, setPro] = useState(false);
  const [texture, setTex] = useState<Texture>('plain');

  useEffect(() => {
    Object.entries(deriveTokens(hex)).forEach(([k, v]) =>
      document.documentElement.style.setProperty(k, v));
  }, [hex]);

  // Setters return false when the Pro pass is needed.
  const setTheme = (next: string) => {
    const preset = themePresets.find(p => p.hex === next);
    if ((!preset || preset.pro) && !isPro) return false;
    setHex(next);
    return true;
  };
  const setTexture = (next: Texture) => {
    if (next !== 'plain' && !isPro) return false;
    setTex(next);
    return true;
  };
  const togglePro = () => {
    if (isPro) {
      setTex('plain');
      if (themePresets.find(p => p.hex === hex)?.pro !== false) setHex('#FAF8F6');
    }
    setPro(!isPro);
  };
  return { hex, isPro, texture, setTheme, setTexture, togglePro };
}

const Ctx = createContext<ReturnType<typeof useThemeState> | null>(null);
export function ThemeProvider({ children }: { children: ReactNode }) {
  return <Ctx.Provider value={useThemeState()}>{children}</Ctx.Provider>;
}
export function useTheme() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useTheme needs ThemeProvider');
  return v;
}
