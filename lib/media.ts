export type MediaType = 'image' | 'video';

// Resolves only if the link is a picture or video file the browser can load.
export function loadMedia(raw: string): Promise<{ media: string; type: MediaType }> {
  return new Promise((resolve, reject) => {
    let url: URL;
    try { url = new URL(raw.trim()); } catch { return reject(new Error('bad link')); }
    if (url.protocol !== 'https:') return reject(new Error('not https'));
    const media = url.href;
    const fail = () => reject(new Error('could not load'));
    if (/\.(mp4|webm|mov|m4v|ogv)$/i.test(url.pathname)) {
      const video = document.createElement('video');
      video.preload = 'metadata';
      video.onloadedmetadata = () => resolve({ media, type: 'video' });
      video.onerror = fail;
      video.src = media;
    } else {
      const img = new Image();
      img.onload = () => resolve({ media, type: 'image' });
      img.onerror = fail;
      img.src = media;
    }
  });
}
