'use client';
import { createContext, useContext, useRef, useState, type ReactNode } from 'react';
import s from './Toast.module.css';

const Ctx = createContext<(msg: string) => void>(() => {});
export const useToast = () => useContext(Ctx);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const show = (m: string) => {
    clearTimeout(timer.current);
    setMsg(m);
    timer.current = setTimeout(() => setMsg(''), 2400);
  };
  return (
    <Ctx.Provider value={show}>
      {children}
      <div role="status" className={s.wrap}>{msg && <span className={s.pill}>{msg}</span>}</div>
    </Ctx.Provider>
  );
}
