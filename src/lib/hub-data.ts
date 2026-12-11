import { getCollection } from 'astro:content';
import { HUB_BASE, hubFor, postsInHub, HUBS, type HubProgramme } from './topic-hubs';
import { breadcrumbSchema, collectionPageSchema, itemListSchema, abs } from './schema';

export const HUB_POSTS_PER_PAGE = 12;

export async function buildHub(programme: HubProgramme, slug: string | undefined, pageParam: string | null) {
  const hub = slug ? hubFor(programme, slug) : undefined;
  if (!hub) return null;
  const cfg = HUB_BASE[programme];
  const all = (await getCollection(cfg.collection as any)) as any[];
  const now = new Date();
  const sorted = all.filter((p) => p.data.pubDate <= now).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  const posts = postsInHub(sorted, hub);
  const totalPages = Math.max(1, Math.ceil(posts.length / HUB_POSTS_PER_PAGE));
  const raw = parseInt(pageParam || '1', 10);
  const page = Number.isNaN(raw) ? 1 : Math.min(Math.max(raw, 1), totalPages);
  const pagePosts = posts.slice((page - 1) * HUB_POSTS_PER_PAGE, page * HUB_POSTS_PER_PAGE);
  const base = `${cfg.base}/${hub.slug}`;
  const href = (p: number) => (p <= 1 ? base : `${base}?page=${p}`);
  const title = page > 1 ? `${hub.title} (Page ${page})` : hub.title;
  const structuredData = [
    collectionPageSchema({ name: hub.h1, description: hub.description, url: href(page) }),
    breadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: cfg.name, url: programme === 'men' ? '/wind' : programme === 'longevity' ? '/longevity' : '/spring' },
      { name: 'Journal', url: cfg.journal },
      { name: hub.label, url: base },
    ]),
    itemListSchema(pagePosts.map((p) => ({ name: p.data.title, url: `${cfg.journal}/${p.slug}` }))),
  ];
  return { hub, cfg, posts, pagePosts, page, totalPages, base, href, title, canonical: abs(href(page)), structuredData, siblings: HUBS[programme] };
}
