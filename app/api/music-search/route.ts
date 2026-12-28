type Hit = { id: string; title: string; artist: string; album: string; cover: string; preview?: string };
const get = async (url: string) => {
  const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new Error(String(res.status));
  return res.json();
};

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get('q')?.trim().slice(0, 100);
  if (!q) return Response.json({ results: [] });
  const term = encodeURIComponent(q);
  try {
    const { data = [] } = await get(`https://api.deezer.com/search?q=${term}&limit=12`);
    const results: Hit[] = data.map((t: any) => ({ id: `dz-${t.id}`, title: t.title, artist: t.artist.name, album: t.album.title, cover: t.album.cover_xl || t.album.cover_big, preview: t.preview || undefined }));
    if (results.length) return Response.json({ results });
  } catch { /* fall through to iTunes */ }
  try {
    const { results = [] } = await get(`https://itunes.apple.com/search?term=${term}&entity=song&limit=12`);
    return Response.json({ results: results.map((t: any): Hit => ({ id: `it-${t.trackId}`, title: t.trackName, artist: t.artistName, album: t.collectionName ?? '', cover: (t.artworkUrl100 ?? '').replace('100x100', '600x600'), preview: t.previewUrl })) });
  } catch {
    return Response.json({ error: 'search unavailable' }, { status: 502 });
  }
}
