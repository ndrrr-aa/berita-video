import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import Parser from "rss-parser";

const args = process.argv.slice(2);
const value = (name: string) => { const index = args.indexOf(name); return index >= 0 ? args[index + 1] : undefined; };
const url = value("--url");
const limit = Number(value("--limit") ?? 3);
const directory = path.resolve(process.cwd(), value("--dir") ?? "data/fetched");
if (!url) throw new Error("Gunakan --url <feed>.");
const clean = (text: string) => text.replace(/<[^>]*>/g, " ").replace(/&(?:amp|lt|gt|quot|#39);/g, (entity) => ({ "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'" }[entity] ?? entity)).replace(/\s+/g, " ").trim();
const shorten = (text: string) => { const value = text.slice(0, 118); return value.length === text.length ? value : `${value.slice(0, value.lastIndexOf(" "))}…`; };
const slugify = (text: string) => clean(text).toLowerCase().normalize("NFKD").replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-").slice(0, 80);
const feed = await new Parser().parseURL(url);
await fs.mkdir(directory, { recursive: true });
for (const item of feed.items.slice(0, limit)) {
  const summary = clean(item.contentSnippet ?? item.content ?? item.title ?? "");
  const bullets = summary.split(/(?<=[.!?])\s+/).filter(Boolean).slice(0, 3).map(shorten);
  const publishedAt = item.isoDate?.slice(0, 10) ?? new Date().toISOString().slice(0, 10);
  const article = { id: slugify(item.title ?? "berita"), kicker: item.categories?.[0] ?? "BERITA", title: clean(item.title ?? "Tanpa judul"), summary, bullets: bullets.length ? bullets : [shorten(summary)], quote: null, image: null, caption: null, source: { name: feed.title ?? "Sumber RSS", url: item.link ?? url }, publishedAt };
  await fs.writeFile(path.join(directory, `${article.id}.json`), `${JSON.stringify(article, null, 2)}\n`);
}
