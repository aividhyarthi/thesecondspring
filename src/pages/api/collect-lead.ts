import type { APIRoute } from 'astro';

// Confirmed working Apps Script URL — update APPS_SCRIPT_URL env var to override
const FALLBACK_URL = 'https://script.google.com/macros/s/AKfycbxQyTXS8mPCNfTbv1FRzq2gzHFE0FDetR4H0eZtx3jUWbRBxuWyvTj-9TEfCbzDXhjU8Q/exec';

const SECTIONS: Record<string, string> = { her: 'Women', his: 'Men', long: '40+' };

export const POST: APIRoute = async ({ request }) => {
  let body: Record<string, unknown> = {};
  try { body = await request.json(); } catch { /* ignore */ }

  const text = (v: unknown) => String(v ?? '').slice(0, 500);
  const section = SECTIONS[text(body.section)] ?? (body.vertical === 'wind' ? 'Men' : 'Women');

  // The Google Sheet has no "website" column, so it is written at the start of "level".
  let level: string;
  if (body.type === 'survey') level = `${section} | Survey | ${text(body.answers)}`;
  else if (body.type === 'contact') level = `Contact message | ${text(body.topic)} | ${text(body.name)} | ${String(body.message ?? '').slice(0, 1200)}`;
  else if (body.type === 'updates') level = `${section} | Wants updates${body.level ? ' | ' + text(body.level) : ''}`;
  else level = `${section} | ${text(body.level) || 'Symptom check started'}`;

  const url = new URL(process.env.APPS_SCRIPT_URL || FALLBACK_URL);
  url.searchParams.set('email', text(body.email));
  url.searchParams.set('phone', text(body.phone));
  url.searchParams.set('age',   text(body.age));
  url.searchParams.set('score', text(body.score));
  url.searchParams.set('level', level);

  let ok = false;
  try {
    const res = await fetch(url.toString(), { method: 'GET' });
    ok = res.ok;
    if (!ok) console.error('[collect-lead] sheet replied', res.status);
  } catch (err) {
    console.error('[collect-lead] failed:', (err as Error).message);
  }

  return new Response(JSON.stringify({ ok }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
