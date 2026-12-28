'use client';
import Link from 'next/link';
import { useEffect, useState, type FormEvent } from 'react';
import { useToast } from '@/components/shell/Toast';
import { createClient } from '@/utils/supabase/client';
import s from './Profile.module.css';

export default function AccountSection() {
  const [email, setEmail] = useState<string | null>(null);
  const [password, setPassword] = useState('');
  const toast = useToast();

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setEmail(session?.user.email ?? null));
    return () => data.subscription.unsubscribe();
  }, []);

  if (!email) return <><p className={s.muted}>you’re browsing as a guest.</p><Link href="/login">sign in or create an account</Link></>;

  const change = async (e: FormEvent) => {
    e.preventDefault();
    const { error } = await createClient()!.auth.updateUser({ password });
    toast(error ? error.message : 'password changed');
    if (!error) setPassword('');
  };
  const signOut = async () => {
    const { error } = await createClient()!.auth.signOut();
    if (error) return toast(error.message);
    window.location.assign('/login'); // full reload clears in-memory data
  };
  return (
    <>
      <p>{email}</p>
      <form onSubmit={change} className={s.field}>
        <input type="password" required minLength={8} autoComplete="new-password" aria-label="new password" placeholder="new password" value={password} onChange={e => setPassword(e.target.value)} />
        <button type="submit">change password</button>
      </form>
      <button type="button" onClick={signOut}>sign out</button>
    </>
  );
}
