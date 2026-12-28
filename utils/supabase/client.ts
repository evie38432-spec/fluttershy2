import { createBrowserClient } from '@supabase/ssr';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// null means guest/demo mode: no keys configured.
export const createClient = () => (url && key ? createBrowserClient(url, key) : null);
