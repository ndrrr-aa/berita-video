import { z } from "zod";
import sample from "../data/sample-1.json";

const quoteSchema = z.object({
  text: z.string(),
  speaker: z.string(),
  role: z.string(),
});

export const articleSchema = z.object({
  id: z.string(),
  kicker: z.string(),
  title: z.string(),
  summary: z.string(),
  bullets: z.array(z.string()).min(1).max(3),
  quote: quoteSchema.nullable(),
  image: z.string().nullable(),
  caption: z.string().nullable(),
  source: z.object({ name: z.string(), url: z.string() }),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  audio: z.string().nullable().default(null),
  narration: z.array(z.string()).length(5).nullable().default(null),
});

export type Article = z.infer<typeof articleSchema>;
export const defaultProps: Article = articleSchema.parse(sample);

const namaBulan = [
  "JANUARI",
  "FEBRUARI",
  "MARET",
  "APRIL",
  "MEI",
  "JUNI",
  "JULI",
  "AGUSTUS",
  "SEPTEMBER",
  "OKTOBER",
  "NOVEMBER",
  "DESEMBER",
];

export const formatTanggal = (iso: string): string => {
  const [tahun, bulan, hari] = iso.split("-").map(Number);
  return `${hari} ${namaBulan[bulan - 1]} ${tahun}`;
};
