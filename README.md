# berita-video

Template [Remotion](https://remotion.dev) untuk mengubah **satu artikel berita** menjadi video editorial 1920×1080, 30 fps, 45 detik. Cocok untuk redaksi kecil yang ingin menerbitkan berita dalam format video pendek tanpa membuka After Effects.

Tidak butuh API key, tidak butuh layanan TTS berbayar, tidak butuh server: artikel masuk sebagai JSON, video keluar sebagai MP4. Musik latar, efek suara, dan narasi sudah disertakan sebagai file lokal di `public/audio/`.

[![CI](https://github.com/ndrrr-aa/berita-video/actions/workflows/ci.yml/badge.svg)](https://github.com/ndrrr-aa/berita-video/actions/workflows/ci.yml)
![Remotion](https://img.shields.io/badge/Remotion-4.0.548-0B84FF)
![License](https://img.shields.io/badge/license-MIT-black)

![Pratinjau lima scene](docs/preview.png)

▶ [Tonton contoh hasil render 45 detik (MP4, 1280×720, 1,6 MB)](docs/demo.mp4) — artikel `data/sample-1.json`, lengkap dengan musik, efek suara, dan narasi.

## Isi video

| Scene | Durasi | Frame | Isi |
| --- | --- | --- | --- |
| 1 | 6 dtk | 0–179 | Kicker, judul, garis aksen, ringkasan |
| 2 | 12 dtk | 180–539 | Satu sampai tiga poin kunci |
| 3 | 10 dtk | 540–839 | Kutipan narasumber |
| 4 | 8 dtk | 840–1079 | Foto artikel dan caption |
| 5 | 9 dtk | 1080–1349 | Sumber, ajakan baca, pita penutup |

Perpindahan antar-scene memakai sapuan lembar kertas (`TransitionSweep`) yang menutupi potongan, jadi terasa seperti halaman koran yang dibalik, bukan slide presentasi. Musik latar, *whoosh* di setiap potongan, dan narasi bahasa Indonesia ikut disusun dari frame yang sama. Semua gerak dihitung dari `useCurrentFrame()`, jadi hasil di Studio dan hasil render CLI selalu identik.

## Mulai cepat

```bash
npm install
npm run dev                       # buka Remotion Studio
npm run render -- --article data/sample-1.json --out out/sample-1.mp4
```

Render seluruh artikel di `data/`:

```bash
npm run render -- --all --out out/
```

Ambil artikel dari RSS lalu render:

```bash
npm run fetch -- --url https://contoh.com/feed --limit 3 --dir data/fetched
npm run render -- --article data/fetched/judul-artikel.json --out out/judul-artikel.mp4
```

## Format JSON

Satu artikel = satu file. Skema lengkap ada di `src/article.ts` dan divalidasi dengan Zod sebelum render, jadi field yang salah langsung gagal dengan pesan jelas.

| Field | Tipe | Keterangan |
| --- | --- | --- |
| `id` | string | Identitas artikel dan nama file saat `--all` |
| `kicker` | string | Label kategori, tampil sebagai chip di Scene 1 |
| `title` | string | Judul utama, ukuran menyesuaikan panjang |
| `summary` | string | Ringkasan: tampil sebagai paragraf pembuka di Scene 1, dan menggantikan kutipan/foto bila kosong |
| `bullets` | string[] | 1–3 poin kunci untuk Scene 2 |
| `quote` | object \| null | `{ text, speaker, role }` untuk Scene 3 |
| `image` | string \| null | Path relatif di `public/`, misal `images/foto.jpg` |
| `caption` | string \| null | Keterangan foto dan kredit |
| `source` | object | `{ name, url }`, tampil di footer dan Scene 5 |
| `publishedAt` | string | `YYYY-MM-DD`, ditampilkan sebagai `3 DESEMBER 2026` |
| `audio` | string \| null | Satu berkas audio di `public/`, diputar sepanjang video |
| `narration` | string[5] \| null | Lima berkas narasi per scene, masing-masing mulai di awal scene-nya |

Scene 3 memakai kutipan bila ada; kalau `quote` kosong, panel menampilkan `summary`. Scene 4 memakai foto bila ada; kalau `image` kosong, panel menampilkan ringkasan bertipe teks. Dua contoh di `data/` sengaja berbeda: `sample-1.json` punya foto dan kutipan, `sample-2.json` tidak punya foto.

## Menyesuaikan

- **Durasi dan urutan scene** — `src/Video.tsx`. Setiap `<Sequence>` punya `from` dan `durationInFrames`; total harus tetap 1350 frame (45 dtk) bila ingin durasi akhir sama.
- **Warna dan font** — `src/theme.ts` (`paper`, `paperDeep`, `ink`, `inkSoft`, `muted`, `accent`) serta pemetaan `InstrumentSerif`, `Inter`, dan `JetBrainsMono`. Semua font dimuat dari `@remotion/google-fonts`, tidak ada file font yang perlu diunduh.
- **Teks antarmuka** — label seperti `BACA SELENGKAPNYA` ada di `src/scenes/Scene5Outro.tsx`; label footer ada di `src/components/SceneFooter.tsx`.

## Struktur proyek

```
src/
  index.ts            registerRoot
  Root.tsx            komposisi "BeritaVideo"
  article.ts          skema Zod, tipe, defaultProps, formatTanggal()
  theme.ts            palet, ukuran, font
  Video.tsx           lima Sequence + jalur audio
  scenes/             Scene1Headline … Scene5Outro
  components/         Paper, Masthead, KickerChip, Rule, SceneFooter,
                      TransitionSweep, anim.ts
scripts/
  render.ts           render satu atau semua artikel
  fetch-rss.ts        ubah feed RSS menjadi JSON artikel
  make-audio.mjs      sintesis musik latar dan efek suara (WAV)
data/                 contoh artikel
public/images/        gambar artikel
public/audio/         musik, SFX, dan narasi hasil render
docs/                 pratinjau untuk README
```

## Audio

Semua audio ada di dalam repo, jadi render tidak memanggil layanan luar:

| File | Fungsi |
| --- | --- |
| `public/audio/bed.wav` | musik latar 45 detik; volume 0.22 bila ada narasi, 0.8 bila tanpa narasi |
| `public/audio/whoosh.wav` | transisi di frame 180, 540, 840, 1080 |
| `public/audio/stamp.wav` | aksen saat judul dan kutipan masuk |
| `public/audio/tick.wav` | klik halus pada tiap poin kunci |
| `public/audio/riser.wav` | naik menuju kartu penutup |
| `public/audio/vo/s1–s5.mp3` | narasi Indonesia per scene |

Musik dan efek suara disintesis ulang dengan:

```bash
node scripts/make-audio.mjs
```

Skrip itu menulis ulang `bed.wav`, `whoosh.wav`, `stamp.wav`, `tick.wav`, dan `riser.wav` pada 48 kHz mono. Tidak butuh sampel berlisensi, jadi repo bebas dari masalah hak pakai audio.

Narasi dibuat dengan [edge-tts](https://github.com/rany2/edge-tts) memakai suara `id-ID-ArdiNeural`:

```bash
edge-tts --voice id-ID-ArdiNeural --rate=+6% --text "..." --write-media public/audio/vo/s1.mp3
```

Kalau artikel Anda berbeda, ganti teks narasi lalu render ulang. Durasi tiap potongan VO dijaga di bawah durasi scene-nya (s1 4,1 dtk; s2 8,5 dtk; s3 7,9 dtk; s4 4,4 dtk; s5 3,4 dtk) supaya tidak terpotong di batas scene.

Untuk mematikan seluruh audio tanpa mengubah scene, hapus blok `<Audio>` di `src/Video.tsx` atau set `volume={0}`.

## Kebutuhan

- Node.js 20.19+, 22.13+, atau 24+
- Tidak perlu Chromium terpisah; Remotion mengunduhnya sendiri saat render pertama
- Tidak perlu `ffmpeg` di PATH untuk render MP4

## Lisensi dan kredit

Kode dilisensikan MIT — lihat [LICENSE](LICENSE).

Foto contoh di `public/images/demo-1.jpg` berasal dari [Wikimedia Commons: Plastic Waste 00998](https://commons.wikimedia.org/wiki/File:Plastic_Waste_00998.jpg), lisensi CC BY-SA 4.0. Kredit tercantum di `caption` artikel contoh. Ganti dengan foto redaksi Anda sebelum dipakai komersial.
