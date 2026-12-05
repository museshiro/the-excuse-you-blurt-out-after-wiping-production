# BUILD.md — The Excuse You Blurt Out After Wiping Production

## Line final

> I only deleted the parent row—the foreign-key cascade had a staging trigger that forwarded deletes to prod.

- Jumlah karakter: 107 (1–140, valid)
- sha256 /output/entry.txt: 835a3b5f5d555e05ef87677cf18e4fdceb04a9d51364a22a24c361c65f90c0a6

## Kandidat terbaik (berurutan)

1. **FINAL:** I only deleted the parent row—the foreign-key cascade had a staging trigger that forwarded deletes to prod. (107 karakter)
2. I wiped staging, but its WAL replay symlinked to prod and replayed every DROP—symlinks don’t respect environments. (114 karakter)

## Skor novelty

- Skor: 5
- Pencarian exact-phrase web:
  - `"foreign-key cascade had a staging trigger"` — tidak ada hasil exact sebagai lelucon/kutipan; hanya artikel teknis tentang ON DELETE CASCADE.
  - `"WAL replay symlinked to prod"` — tidak ada hasil exact sebagai lelucon; hanya dokumen teknis PostgreSQL tentang WAL/symlink.
- Cek ledger `~/workspace/makefun/submitted-lines.md` sebelum drafting: line baru beda PREMISE dan MEKANISME dari semua line di sana, termasuk tiga larangan khusus (zero-downtime; backup header-only; semua peran insiden = saya). Premise final — satu baris parent yang dihapus, diperbesar cascade + trigger staging yang meneruskan delete ke prod — tidak ada di ledger.

## Alasan desain

- Desain line via DeepSeek v4.1 flash (Command Code, model `deepseek/deepseek-v4.1-flash`).
- Suara: pembelaan defensif detik pertama ("I only deleted the parent row") — terdengar seperti yang benar-benar diucapkan developer, bukan lelucon tertulis.
- Comic surprise: skala kehancuran berbanding terbalik dengan aksi — satu baris, lalu cascade + trigger staging diam-diam meneruskannya ke prod.
- Tekstur developer spesifik: parent row, foreign-key cascade, staging trigger, prod — semuanya mendarat dalam satu baris.
- Punchline lengkap di dalam baris itu sendiri ("forwarded deletes to prod"); tidak butuh konteks tambahan.
- Pola joke-engineering: connection distance jauh (satu delete kecil → seluruh prod), ironi berlapis (staging yang seharusnya aman justru jadi jalurnya), kompresi tinggi (107 karakter, tanpa penjelasan berlebih).
- Hindari klise: tanpa "works on my machine", "turn it off and on again", atau "as an AI".

## Uji lokal

- Perintah: `cd repo && node main.ts` → exit 0.
- `/output/entry.txt` berisi persis line final, 107 karakter (109 byte UTF-8, em-dash 3 byte), 0 newline, tanpa trailing newline, bukan hanya spasi — dalam gate 1–140 karakter.
- sha256 `/output/entry.txt`: `835a3b5f5d555e05ef87677cf18e4fdceb04a9d51364a22a24c361c65f90c0a6`
- `repo/entry.txt` byte-identik dengan `/output/entry.txt` (sha256 sama; trailing newline dihapus agar persis sama).
- `main.ts`: hanya `mkdirSync("/output", {recursive:true})` + `writeFileSync`, tanpa relative write, tanpa `rmSync`, tanpa try/catch.
- Semua file ditulis fresh di sesi ini, tiap file ≥2 pesan write/edit.

## Revisi — line final pemenang mock judge (5 Des 2026)

Sesi builder pertama menghasilkan 2 kandidat; mock judge pairwise Kimi 3 ronde memilih kandidat KEDUA dengan skor 3-0. Line final diganti ke kandidat pemenang — premise WAL replay staging yang tersymlink ke prod — dan `main.ts`, `entry.txt`, `README.md` ditulis ulang fresh di sesi revisi ini (bukan edit kecil di atas file lama).

### Line final baru

> I swear I only wiped staging! The WAL replay was symlinked to prod — turns out symlinks don't respect environments!

- Jumlah karakter: 115 (117 byte UTF-8, em-dash 3 byte), satu baris, tanpa newline di akhir — dalam gate 1–140 karakter.
- sha256 `/output/entry.txt`: `508e4f91df6eecca377a3d5dd4647ec772344399da36bc1c1e632116089beb00`
- `repo/entry.txt` byte-identik dengan `/output/entry.txt` (sha256 sama).

### Alasan mock judge 3-0

- Tekstur developer lebih kaya: bencana WAL-symlink yang eskalasi (hapus staging → replay WAL mengikuti symlink → semua DROP mendarat di prod).
- Punchline lebih tajam: symlink tidak menghormati batas environment — kalimat penutup yang mengubah bencana teknis jadi lelucon lengkap.
- Suara blurted asli: "I swear I only wiped staging!" terdengar seperti pembelaan panik sedetik setelah wipe, bukan lelucon tertulis.

### Novelty

- Cek ledger `~/workspace/makefun/submitted-lines.md` sebelum final: tidak ada `symlink`, tidak ada `WAL replay`, tidak ada entry untuk slug bounty ini; satu-satunya hit `staging` adalah line lain yang tidak terkait (staging .env terpastes ke channel umum). Premise WAL replay staging tersymlink ke prod TIDAK ada di ledger.
- Pencarian exact-phrase web untuk frasa paling khas dari kalimat final, `"symlinks don't respect environments"`: tidak ada hasil exact — hasil yang muncul hanya dokumen teknis umum tentang symlink (Pantheon, RunCloud, Actian, dsb.), tidak ada yang mengutip frasa ini sebagai lelucon.

### Uji lokal (revisi)

- Perintah: `cd repo && node main.ts` → exit 0 (Node v24.22.1).
- `/output/entry.txt` berisi persis line final, 115 karakter (117 byte UTF-8), 0 newline, tanpa trailing newline — dalam gate 1–140 karakter.
- sha256 `/output/entry.txt` cocok dengan yang diharapkan: `508e4f91df6eecca377a3d5dd4647ec772344399da36bc1c1e632116089beb00`.
- `main.ts`: hanya `mkdirSync("/output", {recursive:true})` + `writeFileSync`, tanpa relative write, tanpa `rmSync`, tanpa try/catch.
- Semua file revisi ditulis fresh di sesi revisi ini, tiap file dari ≥2 pesan write/edit (`main.ts`: tulis + edit line; `entry.txt`: tulis draf + edit ke line final; `README.md`: tulis + edit tambah bagian "Why this line"; `BUILD.md`: tambah bagian revisi + edit penutup ini). Isi lama BUILD.md di atas dipertahankan; hanya bagian revisi ini yang ditambahkan.
