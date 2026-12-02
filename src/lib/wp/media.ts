const UPLOADS = /https?:\/\/(?:www\.)?holaestereo\.com\/wp-content\/uploads\/(\d{4}\/\d{2}\/[^\s"'<>(),?#]+)/g;

/** `/media/AAAA/MM/f.ext` para una URL de uploads de WordPress, o `null` si no lo es. */
export function mediaPathFor(url: string): string | null {
  const m = new RegExp(UPLOADS.source).exec(url);
  return m ? `/media/${m[1]}` : null;
}

export function rewriteMediaUrls(html: string): { html: string; urls: string[] } {
  const urls = new Set<string>();
  const out = html.replace(UPLOADS, (full, rest: string) => {
    urls.add(full);
    return `/media/${rest}`;
  });
  return { html: out, urls: [...urls] };
}
