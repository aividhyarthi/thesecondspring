// Article hero images come from Unsplash. About half of the articles were written
// with a short photo ID (images.unsplash.com/photo-gGZ8ZynljWk?...). The image CDN
// does not serve short IDs, and Unsplash's download route rate-limits after a few
// requests, so those images can never load reliably. Treat them as "no image" so
// pages render clean text-first layouts instead of broken pictures.
// Full numeric IDs (photo-1519824145371-296894a0daa9) do work and pass through.
const SHORT_ID = /^https:\/\/images\.unsplash\.com\/photo-([A-Za-z0-9_-]+)(?:\?.*)?$/;

export function fixImage(url?: string): string | undefined {
  if (!url) return url;
  const m = url.match(SHORT_ID);
  if (!m) return url;
  // Real long IDs look like 1519824145371-296894a0daa9
  if (/^\d{10,}-[0-9a-f]+$/.test(m[1])) return url;
  return undefined;
}
