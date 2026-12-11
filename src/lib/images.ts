// Article hero images come from Unsplash. Many articles were written with the
// short photo ID (e.g. images.unsplash.com/photo-gGZ8ZynljWk?...), which
// images.unsplash.com does not serve, so those images were broken on the page,
// in social shares and in Article schema. Unsplash does serve short IDs through
// its photo route, so rewrite them here. Full numeric IDs pass through unchanged.
const SHORT_ID = /^https:\/\/images\.unsplash\.com\/photo-([A-Za-z0-9_-]{8,14})(?:\?.*)?$/;

export function fixImage(url?: string): string | undefined {
  if (!url) return url;
  const m = url.match(SHORT_ID);
  if (!m) return url;
  const id = m[1];
  // A real long ID looks like 1519824145371-296894a0daa9; leave those alone.
  if (/^\d{10,}-[0-9a-f]+$/.test(id)) return url;
  return `https://unsplash.com/photos/${id}/download?w=1200`;
}
