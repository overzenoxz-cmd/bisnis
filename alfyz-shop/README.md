# ALFYZ.ID — Digital Shop

Website statis HTML, CSS, JavaScript. Bisa dibuka langsung di Acode atau di-host melalui GitHub Pages.

## Struktur folder

```text
alfyz-shop/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── images/
    │   ├── minecraft-skin.jpg
    │   └── minecraft-server.jpg
    └── payment/
        └── qris.png
```

## Ganti aset milikmu

Taruh file gambar dengan nama dan lokasi berikut:
- Foto contoh skin Minecraft: `assets/images/minecraft-skin.jpg`
- Foto setup server Minecraft: `assets/images/minecraft-server.jpg`
- Contoh thumbnail Unstable SMP: `assets/images/thumbnail-unstable-smp.jpg`
- QRIS pembayaran: `assets/payment/qris.png`

Gunakan format JPG/PNG. Kalau nama file berbeda, ubah `src` pada `index.html`.

## Atur WhatsApp admin

Buka `script.js`, cari baris:

```js
const ADMIN_WHATSAPP = "628XXXXXXXXXX";
```

Ganti dengan nomor WhatsApp admin format internasional tanpa `+`, spasi, atau strip. Contoh format: `6281234567890`.

## Jalankan di Acode

1. Extract folder project.
2. Buka folder `alfyz-shop` melalui Acode.
3. Buka `index.html`, lalu jalankan lewat preview/browser.
4. Tambahkan gambar dan QRIS milikmu ke folder `assets`.

## Deploy ke GitHub Pages

1. Buat repository GitHub, misalnya `alfyz-shop`.
2. Upload seluruh isi folder ini ke root repository.
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu Save.
6. Jika memakai domain `alfyz.id`, atur custom domain di halaman Pages dan DNS domain di penyedia domain.

## Catatan pembayaran

Versi ini adalah frontend statis. QRIS ditampilkan sebagai gambar dan pembayaran belum diverifikasi otomatis. Admin perlu memeriksa bukti transfer secara manual. Untuk payment gateway otomatis, dibutuhkan backend/server dan integrasi penyedia pembayaran resmi. Jangan menaruh secret key di JavaScript frontend.
