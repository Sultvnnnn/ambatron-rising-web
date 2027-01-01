# Ambatron Rising

Website proyek Pemrograman Game Mobile, dibuat dengan Next.js, TypeScript, Tailwind CSS dan Bun.

## Pengembangan

Jalankan `bun install` dan `bun run dev`, lalu buka http://localhost:3000. Untuk produksi, jalankan `bun run build` lalu `bun run start`.

## Pengujian

- `bun run typecheck` memeriksa TypeScript.
- Dengan server aktif di port 3000 dan Google Chrome terpasang, jalankan `node scripts/smoke.mjs`. Periksa hasil tangkapan layar desktop.jpg, mobile.jpg dan play.jpg di folder proyek.

## Memperbarui game

Folder `public/game` berisi salinan build Flutter Web. Untuk memperbaruinya, jalankan `flutter build web --release --base-href /game/ --no-web-resources-cdn` di proyek Flutter dan salin isi `build/web` ke `public/game`. Pastikan CanvasKit tetap dimuat dari `/game/canvaskit/` dan uji halaman `/game/index.html`.

Halaman utama memakai gambar, sprite dan musik dari `public/game/assets/assets`. Jika nama aset berubah, sesuaikan jalur di `app/page.tsx`. Video di `public/demo.mp4` berasal dari demo Lintang sesi 10–11.
