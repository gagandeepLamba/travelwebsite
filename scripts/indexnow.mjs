#!/usr/bin/env node
// Tells Bing, Yandex and other IndexNow engines that pages changed, so they
// recrawl in minutes instead of days. Run after a deploy:
//   node scripts/indexnow.mjs                 (every URL in the live sitemap)
//   node scripts/indexnow.mjs /blog/some-post (just these paths)
// The key is public by design: engines verify it at /<key>.txt on the site.

const SITE = "https://www.planourtravel.com";
const KEY = "750f9dea271cbf34097e2e4b30dbfa0b";

async function sitemapUrls() {
  const res = await fetch(`${SITE}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml returned ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

const paths = process.argv.slice(2);
const urlList = paths.length ? paths.map((p) => new URL(p, SITE).toString()) : await sitemapUrls();

// The protocol accepts up to 10,000 URLs per request.
for (let i = 0; i < urlList.length; i += 10000) {
  const batch = urlList.slice(i, i + 10000);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: batch }),
  });
  console.log(`IndexNow: submitted ${batch.length} URLs -> ${res.status} ${res.statusText}`);
}
