'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState, type FormEvent } from 'react';
import { createClient } from '@/utils/supabase/client';
import s from './Login.module.css';

export default function Page() {
  const router = useRouter();
  const [mode, setMode] = useState<'in' | 'up'>('in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => { if (location.search.includes('error')) setMessage('that sign-in didn’t finish. please try again.'); }, []);
  const redirectTo = () => `${location.origin}/auth/callback`;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) return setMessage('login isn’t configured yet. continue as guest.');
    setBusy(true);
    const { data, error } = mode === 'in'
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password, options: { emailRedirectTo: redirectTo() } });
    setBusy(false);
    if (error) return setMessage(error.message);
    if (data.session) { router.push('/scrapbook'); router.refresh(); }
    else setMessage('check your email to confirm your account.');
  };
  const google = async () => {
    const supabase = createClient();
    if (!supabase) return setMessage('login isn’t configured yet. continue as guest.');
    const { error } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: redirectTo() } });
    if (error) setMessage(error.message);
  };

  return (
    <div className={s.page}>
      <h1>fluttershy</h1>
      <form onSubmit={submit} className={s.form}>
        <input type="email" required autoComplete="email" aria-label="email" placeholder="email" value={email} onChange={e => setEmail(e.target.value)} />
        <input type="password" required minLength={8} autoComplete={mode === 'in' ? 'current-password' : 'new-password'} aria-label="password" placeholder="password (8+ characters)" value={password} onChange={e => setPassword(e.target.value)} />
        <button type="submit" disabled={busy} className={s.primary}>{busy ? 'one moment…' : mode === 'in' ? 'sign in' : 'create account'}</button>
      </form>
      <button type="button" onClick={google}>continue with Google</button>
      <button type="button" onClick={() => { setMode(mode === 'in' ? 'up' : 'in'); setMessage(''); }}>{mode === 'in' ? 'new here? create an account' : 'have an account? sign in'}</button>
      <Link href="/feed">look around as a guest</Link>
      <p role="status">{message}</p>
    </div>
  );
}
