# SnapBooth Pro — Software Photobooth Bisnis Self-Service

Paket repositori siap upload ke **GitHub** untuk menjalankan aplikasi photobooth bisnis dari awal hingga akhir (QRIS, Voucher, Pilihan Frame 2×6 & 4R, Kamera Live/Demo, Cetak Otomatis, QR Softfile, dan Dashboard Admin).

## Isi Folder
- `index.html` — Aplikasi utama SnapBooth Pro (siap langsung jalan di GitHub Pages / Vercel / Cloudflare Pages).
- `start-kiosk-windows.bat` — Script klik ganda untuk membuka Chrome dalam mode layar penuh (`--kiosk`) + cetak otomatis tanpa pop-up (`--kiosk-printing`).
- `server/` — Starter backend Node.js + Express (`server.js` & `package.json`) untuk server lokal dan integrasi QRIS Midtrans/Xendit + upload file QR.

## Cara Upload ke GitHub & Aktifkan Online (Gratis + HTTPS)
1. Buat repositori baru di [github.com/new](https://github.com/new), beri nama misalnya `snapbooth-pro`.
2. Ekstrak file ZIP ini, lalu upload semua isi folder ke repositori tersebut (bisa lewat tombol **Add file → Upload files** di GitHub atau lewat `git push`).
3. Untuk langsung online dengan HTTPS (wajib agar kamera webcam berjalan):
   - **GitHub Pages:** Buka **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `/ (root)` → Save**. Dalam 1 menit aplikasi aktif di `https://<username>.github.io/snapbooth-pro/`.
   - **Atau Vercel / Cloudflare Pages:** Hubungkan repositori GitHub Anda, lalu klik **Deploy**.
4. **Cara Update di Masa Depan:** Cukup perbarui file `index.html` di GitHub, lalu tekan `F5` (refresh) di PC photobooth.

## Cara Menjalankan Lokal di PC Photobooth (Opsional)
Jika ingin menjalankan lewat server lokal (`http://localhost:3000`):
```bash
cd server
npm install
npm start
```
Lalu klik ganda `start-kiosk-windows.bat` untuk membuka layar Kiosk.

## Akun Admin Default
- **PIN Admin:** `1234` (ubah di menu **Admin → Pengaturan Booth & Harga**)
- **Voucher Bawaan:** `GRATIS` (100%), `PROMO50` (50%), `VIP20` (20%)
