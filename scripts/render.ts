import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { bundle } from "@remotion/bundler";
import { getCompositions, renderMedia, selectComposition } from "@remotion/renderer";
import { articleSchema } from "../src/article";

const root = process.cwd();
const args = process.argv.slice(2);
const value = (name: string) => { const index = args.indexOf(name); return index >= 0 ? args[index + 1] : undefined; };
const all = args.includes("--all");
const articlePath = value("--article");
const outPath = value("--out");
const crfValue = value("--crf");

const main = async () => {
if ((!all && !articlePath) || !outPath) throw new Error("Gunakan --article <file> atau --all, serta --out <path>.");

const loadArticle = async (file: string) => articleSchema.parse(JSON.parse(await fs.readFile(file, "utf8")));
const files = all ? (await fs.readdir(path.join(root, "data"))).filter((file) => file.endsWith(".json")).map((file) => path.join(root, "data", file)) : [path.resolve(root, articlePath as string)];
const serveUrl = await bundle({ entryPoint: path.join(root, "src/index.ts"), webpackOverride: (config) => config });
const compositions = await getCompositions(serveUrl);
const composition = compositions.find((item) => item.id === "BeritaVideo");
if (!composition) throw new Error("Komposisi BeritaVideo tidak ditemukan.");

for (const file of files) {
  const article = await loadArticle(file);
  const destination = all ? path.join(path.resolve(root, outPath), `${article.id}.mp4`) : path.resolve(root, outPath as string);
  await fs.mkdir(path.dirname(destination), { recursive: true });
  const selected = await selectComposition({ serveUrl, id: "BeritaVideo", inputProps: article });
  await renderMedia({ composition: selected, serveUrl, codec: "h264", outputLocation: destination, inputProps: article, crf: crfValue ? Number(crfValue) : undefined, overwrite: true });
  const size = (await fs.stat(destination)).size / 1024 / 1024;
  console.log(`OK ${path.relative(root, destination)} ${composition.durationInFrames}f ${(composition.durationInFrames / composition.fps).toFixed(2)}s ${size.toFixed(1)}MB`);
}
};

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
