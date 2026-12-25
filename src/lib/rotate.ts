// Picks a different set of items each day (India time). Items are shuffled in a
// fixed order first, so over time every article gets linked, not just the newest.
const hash = (s: string) => [...s].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7);

export function todaysPicks<T extends { slug: string }>(items: T[], n: number, key = ''): T[] {
  if (items.length <= n) return items;
  const day = Math.floor((Date.now() + 5.5 * 3600_000) / 86400_000);
  const order = [...items].sort((a, b) => hash(a.slug) - hash(b.slug));
  const start = (day * n + hash(key)) % order.length;
  return Array.from({ length: n }, (_, i) => order[(start + i) % order.length]);
}
