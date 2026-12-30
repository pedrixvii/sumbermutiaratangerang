# BSSMT — Website tautan dokumen

Website statis HTML/CSS/JS, siap di-deploy ke Vercel.

## Mengatur link PDF Google Drive
1. Upload lima PDF ke Google Drive.
2. Pada setiap PDF, pilih **Bagikan** → ubah akses umum menjadi **Siapa saja yang memiliki link** dengan peran **Pelihat**.
3. Salin link masing-masing PDF.
4. Buka `links.js`, lalu ganti `URL_DI_SINI_01` sampai `URL_DI_SINI_05` dengan link Google Drive yang sesuai.
5. Ubah `title` jika ingin nama tombol berbeda, misalnya `Profil Bank Sampah`.

Link Google Drive biasa (`https://drive.google.com/file/d/ID_FILE/view?...`) bisa langsung dipakai. Tombol akan membuka PDF di tab baru.

## Deploy ke Vercel
1. Ekstrak ZIP ini.
2. Upload folder project ke repository GitHub.
3. Di Vercel pilih **Add New → Project**, lalu import repository tersebut.
4. Framework preset pilih **Other**. Build command dan output directory bisa dikosongkan karena ini website statis.
5. Klik **Deploy**. Vercel akan memberikan domain `*.vercel.app`.

Tidak perlu Node.js, npm, atau build step.


## Palet warna BSSMT
- Hijau utama: `#039A17` (diambil dari warna dominan header/logo)
- Oranye: `#EF7124` (diambil dari warna dominan header)
- Mint: `#D2EBD7` (perkiraan visual dari swatch foto referensi)
