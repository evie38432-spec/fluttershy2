import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  let response = NextResponse.next({ request });
  if (!url || !key) return response;
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: list => {
        list.forEach(c => request.cookies.set(c.name, c.value));
        response = NextResponse.next({ request });
        list.forEach(c => response.cookies.set(c.name, c.value, c.options));
      },
    },
  });
  await supabase.auth.getUser(); // refreshes an expiring session
  return response;
}

export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico|api/music-search).*)'] };
