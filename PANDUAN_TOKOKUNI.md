# Buku Panduan Operasional & Pengembangan — tokokuni

Panduan lengkap ini disusun agar **tokokuni** dapat dijalankan secara mandiri, aman, dan berkelanjutan tanpa biaya server bulanan (memanfaatkan GitHub Pages + Google Sheets + Google Apps Script + Mayar).

---

## 1. Struktur File Proyek

```text
tokokuni/
├── index.html                  # Halaman utama & katalog produk (filter, cari, kategori)
├── produk.html                 # Halaman detail produk dinamis (?id=KUNI-001)
├── sukses.html                 # Portal verifikasi kode unik & pasca pembayaran Mayar
├── assets/
│   ├── config.js               # Konfigurasi pusat (URL Apps Script, Sheet, WhatsApp)
│   ├── style.css               # Sistem desain warna hijau "Botanical Emerald & Sage"
│   └── app.js                  # Logika katalog, generator kode gratis, verifikasi, & chat
├── google-apps-script/
│   └── Code.gs                 # Kode backend yang dipasang di Apps Script spreadsheet Anda
├── PANDUAN_TOKOKUNI.md         # Buku panduan lengkap ini
└── README.md                   # Ringkasan repositori GitHub
```

---

## 2. Langkah Instalasi Awal (Hanya Dilakukan Sekali)

### Langkah A — Pasang Backend di Google Apps Script
1. Buka Google Spreadsheet `tokokuni` Anda.
2. Klik menu **Extensions (Ekstensi) → Apps Script**.
3. Hapus semua kode lama di `Code.gs`, lalu salin seluruh isi file `google-apps-script/Code.gs` ke sana.
4. Pada baris `STORE_BASE_URL`, ganti `https://USERNAME.github.io/tokokuni` dengan alamat GitHub Pages Anda nanti.
5. Klik ikon **Save (Simpan)**.
6. Pada toolbar atas editor Apps Script, pilih fungsi **`setupDatabaseTokokuni`** lalu klik **Run (Jalankan)**.
   - Berikan izin akses (Authorization) jika diminta Google.
   - Secara otomatis spreadsheet Anda akan memiliki 3 tab rapi: **`Produk`**, **`KodeAkses`**, dan **`Pengaturan`** beserta 3 contoh produk!
7. Lakukan **Deploy / Manage Deployments**:
   - Klik **Deploy → Manage deployments** (atau New deployment).
   - Pilih tipe **Web app**.
   - **Execute as:** `Me` (akun Anda).
   - **Who has access:** `Anyone` (Siapa saja).
   - Klik **Deploy** (jika memperbarui deployment lama, pilih **New version** agar URL `/exec` Anda tetap sama!).

### Langkah B — Upload ke GitHub & Aktifkan GitHub Pages
1. Buat repositori baru di GitHub (misalnya bernama `tokokuni`), setel menjadi **Public**.
2. Upload seluruh file proyek (kecuali folder `google-apps-script` boleh tetap ikut atau tidak, aman karena tidak menyimpan password).
3. Buka `assets/config.js`, pastikan `whatsappNumber` sudah diganti dengan nomor WhatsApp Anda (format `628...`).
4. Masuk ke menu **Settings → Pages** di repositori GitHub Anda:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` → folder `/ (root)` → klik **Save**.
5. Tunggu 1–2 menit, website **tokokuni** Anda siap diakses secara publik!

---

## 3. Cara Menambah & Memperbarui Produk (Tanpa Coding!)

Anda tidak perlu mengedit HTML setiap kali menambah produk baru. Cukup buka tab **`Produk`** di Google Sheets `tokokuni` dan tambahkan baris baru:

| Kolom | Cara Pengisian | Contoh |
| :--- | :--- | :--- |
| `id_produk` | Kode unik produk (tanpa spasi) | `KUNI-004` |
| `nama_produk` | Judul produk yang menarik | `Aplikasi Kasir UMKM Ringan` |
| `kategori` | Bebas (otomatis muncul di filter kategori!) | `Aplikasi Web`, `Template`, `E-Book`, `Tryout` |
| `tipe_harga` | Isi `GRATIS` atau `BERBAYAR` | `BERBAYAR` |
| `harga` | Angka polos tanpa Rp/titik (`0` jika gratis) | `45000` |
| `harga_coret` | Opsional untuk menampilkan harga promo (isi `0` jika tidak ada) | `90000` |
| `deskripsi_singkat` | 1–2 kalimat untuk tampilan kartu di halaman depan | `Aplikasi pencatatan penjualan...` |
| `deskripsi_lengkap` | Penjelasan utuh di halaman detail (boleh pakai Enter) | `Dirancang khusus untuk...` |
| `fitur` | Daftar poin keunggulan dipisahkan tanda garis vertikal `\|` | `Bisa offline\|Cetak struk\|Gratis update` |
| `thumbnail_url` | Link gambar sampul (rasio 16:9). Jika kosong, otomatis tampil kartu grafis rapi. | `https://...` |
| `jenis_akses` | Isi `GITHUB` (untuk web/file GitHub) atau `GDRIVE` (untuk file Google Drive) | `GDRIVE` |
| `link_tujuan` | **RAHASIA:** Link file Google Drive atau link GitHub Pages produk. **Tidak pernah dikirim ke browser sebelum kode valid.** | `https://drive.google.com/file/d/.../view` |
| `link_mayar` | Link pembayaran produk dari dashboard Mayar (kosongkan jika gratis) | `https://tokokuni.myr.id/pl/kasir-umkm` |
| `status` | `AKTIF` (tampil di toko) atau `DRAFT` (disembunyikan) | `AKTIF` |
| `unggulan` | `YA` atau `TIDAK` | `YA` |
| `dibuat_pada` | Tanggal penambahan | `2026-12-17` |

### Tips Memasang Gambar Thumbnail
- Simpan gambar sampul produk (format `.webp` atau `.jpg`, lebar 800–1200px) di folder `assets/img/` pada repositori GitHub Anda, lalu isi kolom `thumbnail_url` dengan `assets/img/nama-produk.jpg`. Ini jauh lebih cepat dan stabil dibanding link gambar Google Drive!

### Tips Menyiapkan Link Google Drive & Link GitHub
- **Produk Google Drive:** Klik kanan file/folder di Drive → **Share** → ubah ke **Anyone with the link (Viewer)**. Salin link-nya dan tempel di kolom `link_tujuan`. Pembeli tidak akan bisa melihat link ini sampai kode akses mereka lolos verifikasi.
- **Produk GitHub:** Buat repositori/halaman GitHub Pages terpisah untuk produk Anda, lalu tempel URL aplikasinya di kolom `link_tujuan`.

---

## 4. Cara Integrasi Pembayaran Mayar (GoPay, QRIS, DANA, VA)

Agar pembeli yang membayar melalui Mayar otomatis mendapatkan kode unik:

1. **Buat Produk di Dashboard Mayar:**
   - Daftar/login di Mayar, lalu buat Payment Link / Produk Digital.
   - **Penting:** Cantumkan **ID Produk** (misal `[KUNI-002] Simulasi Tryout Interaktif`) pada Nama Produk di Mayar agar webhook otomatis mengenali produk mana yang dibeli!
   - Salin Payment Link Mayar tersebut ke kolom `link_mayar` di tab `Produk`.
2. **Atur Redirect URL (Halaman Setelah Bayar) di Mayar:**
   - Isi Redirect URL setelah pembayaran sukses dengan:
     `https://USERNAME.github.io/tokokuni/sukses.html?id=KUNI-002&status=paid`
     *(Ganti `KUNI-002` sesuai ID produknya).*
3. **Pasang Webhook Otomatis di Mayar:**
   - Masuk ke pengaturan **Integrasi / Webhook** di dashboard Mayar.
   - Masukkan URL Google Apps Script Web App (`/exec`) Anda:
     `https://script.google.com/macros/s/AKfycbxiOxe1Raz36vgPaggJs2M2tEaHS_RlGTjH3clXQ7IPURtfJpGTe5Lb_pINWpqAC6ZuWQ/exec`
   - Aktifkan event pembayaran berhasil (`payment.received`).
4. **Apa yang terjadi saat pembeli membayar?**
   - Pembeli membayar pakai GoPay / QRIS / DANA / VA di Mayar.
   - Mayar otomatis menghubungi Google Apps Script Anda.
   - Apps Script langsung membuat kode unik `KUNI-PRO-XXXXXX`, mencatatnya di tab `KodeAkses` dengan status `AKTIF`, dan mengirim **email otomatis** berisi kode & tombol buka produk ke pembeli.
   - Pembeli yang diarahkan ke `sukses.html?id=...&status=paid` juga bisa langsung mengetik email pembayarannya untuk mengambil kode seketika tanpa perlu membuka kotak masuk email!

---

## 5. Manajemen Kode Akses & Pengaturan Toko

- **Melihat semua kode yang terbit:** Buka tab **`KodeAkses`**. Anda dapat melihat siapa saja yang mengambil produk gratis maupun membeli produk berbayar, serta berapa kali kode sudah digunakan.
- **Menonaktifkan kode yang disalahgunakan:** Ubah kolom `status` pada baris kode tersebut dari `AKTIF` menjadi `NONAKTIF`. Seketika kode tidak bisa dipakai lagi.
- **Mengubah kuota akses per kode:** Defaultnya `10` kali verifikasi. Anda bisa mengubah angka di kolom `maks_akses` (atau isi `UNLIMITED` untuk tanpa batas).
- **Membuat kode manual (misal untuk giveaway atau transaksi transfer manual):** Di Google Sheets, klik menu atas **🌿 Tokokuni Admin → 2. Buat Kode Berbayar Manual**.
- **Mengubah Nomor WA / Banner Promo:** Cukup edit tab **`Pengaturan`** di Google Sheets, tidak perlu mengubah kode website.

---

## 6. Panduan Pemecahan Masalah (Troubleshooting)

1. **Katalog masih menampilkan "Mode Pratinjau Aktif":**
   - Pastikan Anda sudah menjalankan `setupDatabaseTokokuni` di Apps Script dan melakukan **Deploy → New version** dengan akses `Anyone`.
2. **Perubahan produk di Google Sheets belum langsung berubah di website:**
   - Website menyimpan cache singkat selama 2 menit di browser agar navigasi cepat. Tekan `Ctrl + Shift + R` (hard refresh) atau buka di tab penyamaran (Incognito) untuk melihat perubahan seketika.
3. **Email otomatis kode akses tidak terkirim:**
   - Pastikan saat menjalankan `setupDatabaseTokokuni` atau deploy, Anda sudah menyetujui izin pengiriman email (`MailApp`). Akun Gmail pribadi memiliki kuota gratis hingga ±100 email/hari.
4. **Webhook Mayar belum memicu kode:**
   - Pastikan nama produk di Mayar memuat `id_produk` yang persis sama dengan di tab `Produk` (contoh: `KUNI-002`). Jika pembeli terlanjur bayar sebelum webhook aktif, gunakan menu **🌿 Tokokuni Admin → Buat Kode Berbayar Manual** di Google Sheets.
