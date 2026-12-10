// Tells Bing/IndexNow about NEW pages. Usage:
//   node scripts/indexnow.mjs https://blog.rudrakasturi.com --state sent.txt [--batch 500 | --reping 200] [--dry-run]
// Reads the live sitemap, compares with the list of URLs already sent, sends only the new ones.
import fs from "node:fs";

const KEY = "a415a2521e7f484792fe841d4a75c304";
const args = process.argv.slice(2);
const site = (args.find((a) => a.startsWith("http")) || "").replace(/\/$/, "");
const stateFile = args.includes("--state") ? args[args.indexOf("--state") + 1] : "indexnow-sent.txt";
const dry = args.includes("--dry-run");
const batchMax = args.includes("--batch") ? parseInt(args[args.indexOf("--batch") + 1], 10) : Infinity; // max URLs per run
if (!site) { console.error("Usage: node indexnow.mjs https://your-site.com --state sent.txt"); process.exit(1); }
const host = new URL(site).host;
const hostBare = host.replace(/^www\./, "");

const get = async (u) => {
  const r = await fetch(u, { headers: { "User-Agent": "indexnow-submitter" } });
  if (!r.ok) throw new Error(`${u} -> HTTP ${r.status}`);
  return r.text();
};
const locs = (xml) => [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);

// The key file must be live, otherwise IndexNow rejects everything.
const keyTxt = await get(`${site}/${KEY}.txt`).catch(() => "");
if (keyTxt.trim() !== KEY) { console.error(`Key file not live yet at ${site}/${KEY}.txt - stopping.`); process.exit(1); }

// Walk the sitemap (handles sitemap indexes inside sitemap indexes)
async function walk(u, depth = 0) {
  const xml = await get(u);
  const found = locs(xml);
  if (!/<sitemapindex/i.test(xml)) return found;
  if (depth > 3) return [];
  const out = [];
  for (const child of found) out.push(...(await walk(child, depth + 1)));
  return out;
}
let urls = [];
for (const entry of ["sitemap-index.xml", "sitemap.xml"]) {
  try { urls = await walk(`${site}/${entry}`); if (urls.length) break; } catch (e) { console.log(String(e.message)); }
}
urls = [...new Set(urls)].filter((u) => new URL(u).host.replace(/^www\./, "") === hostBare);
if (!urls.length) { console.error("No URLs found in sitemap - stopping."); process.exit(1); }

// State file: one line per URL, "url<TAB>last-sent date". Older lines with only a URL count as "oldest".
const lastSent = new Map();
if (fs.existsSync(stateFile)) for (const line of fs.readFileSync(stateFile, "utf8").split("\n").filter(Boolean)) {
  const [u, d] = line.split("\t"); lastSent.set(u, d || "1970-01-01");
}
const save = () => fs.writeFileSync(stateFile, [...lastSent].map(([u, d]) => `${u}\t${d}`).join("\n") + "\n");
const today = new Date().toISOString().slice(0, 10);
const repingN = args.includes("--reping") ? parseInt(args[args.indexOf("--reping") + 1], 10) : 0;
let fresh;
if (repingN) {
  // RE-PING MODE: the N URLs that were sent longest ago (and still exist in the sitemap)
  fresh = urls.filter((u) => lastSent.has(u)).sort((a, b) => lastSent.get(a).localeCompare(lastSent.get(b))).slice(0, repingN);
  console.log(`${urls.length} URLs in sitemap, re-sending the ${fresh.length} least recently sent.`);
} else {
  const pending = urls.filter((u) => !lastSent.has(u));
  fresh = pending.slice(0, batchMax);
  console.log(`${urls.length} URLs in sitemap, ${pending.length} not yet sent, sending ${fresh.length} this run.`);
}
if (dry || !fresh.length) { if (dry) console.log(fresh.slice(0, 5).join("\n")); process.exit(0); }

for (let i = 0; i < fresh.length; i += 10000) {
  const batch = fresh.slice(i, i + 10000);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key: KEY, keyLocation: `${site}/${KEY}.txt`, urlList: batch }),
  });
  console.log(`Sent ${batch.length} URLs: HTTP ${res.status}`);
  if (res.status !== 200 && res.status !== 202) { console.error(await res.text()); process.exit(1); }
  batch.forEach((u) => lastSent.set(u, today));
  save();
}
