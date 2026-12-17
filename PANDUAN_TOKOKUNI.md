# Buku Panduan Operasional & Pengembangan — tokokuni (v3 Garden Edition)

Panduan singkat untuk mengelola **tokokuni** secara mandiri dan berkelanjutan (GitHub Pages + Google Sheets + Google Apps Script + Mayar).

---

## 1. Karakter Desain v3 — *Serene Botanical Garden*
- **Palet Warna Teduh (Earth & Muted Floral):**
  - **Muted Sage & Moss (`#3E5C48`, `#73967E`, `#E8F0EA`)**: Hijau dedaunan teduh untuk tombol utama, navbar/footer, dan nuansa segar.
  - **Dusty Apricot Orange (`#B86B4B`, `#CF8A6B`, `#F9EAE1`)**: Oranye terakota lembut untuk aksen harga berbayar dan highlight judul.
  - **Soft Lavender (`#6B5B7B`, `#8D7B9E`, `#F1ECF6`)**: Ungu lavender kalem untuk label kategori, filter, dan bunga kecil.
  - **Warm Cocoa Bark & Oat Cream (`#3B2F28`, `#5A4A40`, `#FAF6F0`)**: Coklat tanah hangat untuk teks dan latar krem lembut tanpa silau.
- **Tipografi Cute & Rapi:** **Quicksand** (bulat manis namun tetap bersih untuk judul & tombol) + **Nunito** (ramah dan tajam untuk paragraf).
- **Animasi Taman Halus:** Ranting daun & bunga kecil SVG bergoyang lembut di sudut hero, 6 kelopak/daun mungil melayang pelan di latar hero (tanpa menghalangi teks), serta kartu produk yang muncul bertahap.

---

## 2. Cara Update ke v3 di GitHub
1. Ekstrak `tokokuni-website-v3-garden.zip`.
2. Timpa `index.html`, `produk.html`, `sukses.html`, `assets/style.css`, dan `assets/app.js` di repositori GitHub Anda (simpan `assets/config.js` lama jika nomor WA sudah diisi).
3. *(Opsional)* Perbarui `google-apps-script/Code.gs` di Apps Script lalu **Deploy → Manage deployments → New version** agar email kode akses & header sheet ikut memakai warna Garden.

---

## 3. Pengelolaan Produk & Integrasi Mayar
- Tambah/edit produk cukup dari tab **`Produk`** di Google Sheets (`id_produk`, `nama_produk`, `kategori`, `tipe_harga`, `harga`, `fitur` dipisah `|`, `jenis_akses` `GDRIVE`/`GITHUB`, `link_tujuan` rahasia, `link_mayar`, `status` `AKTIF`).
- Atur **Redirect URL** di Mayar ke `https://USERNAME.github.io/tokokuni/sukses.html?id=KUNI-002&status=paid` dan **Webhook** ke URL Apps Script `/exec` Anda.
