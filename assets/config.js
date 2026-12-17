/**
 * KONFIGURASI PUSAT TOKOKUNI — GARDEN EDITION (v3)
 * Cukup ubah file ini jika ingin mengganti URL Apps Script, WhatsApp, atau identitas toko.
 */
window.TOKOKUNI_CONFIG = {
  // Identitas Toko
  storeName: "tokokuni",
  tagline: "Taman Produk Digital Terkurasi untuk Produktivitas & Pembelajaran",

  // URL Backend Google Apps Script (Web App /exec)
  appsScriptUrl: "https://script.google.com/macros/s/AKfycbxiOxe1Raz36vgPaggJs2M2tEaHS_RlGTjH3clXQ7IPURtfJpGTe5Lb_pINWpqAC6ZuWQ/exec",

  // URL Google Sheets Publish to Web (fallback baca katalog jika Apps Script belum diperbarui)
  publishedSheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQbM9UHQt_UOAuxWsgQa0g0d4c-4Nceol5ybVO4PRC_C34z5g6t5PJ_b1R_GQQdDYUPcjp6FGT_Xflq/pubhtml",

  // Nomor WhatsApp Pemilik Toko (Format internasional tanpa +, misal: 6281234567890)
  // Catatan: Nilai ini juga dapat ditimpa otomatis dari tab "Pengaturan" di Google Sheets.
  whatsappNumber: "6281337103564",
  ownerName: "Admin tokokuni",
  operatingHours: "Senin – Sabtu, 08.00 – 21.00 WIT",

  // Aktifkan data contoh bawaan HANYA jika database spreadsheet masih benar-benar kosong
  enableDemoFallback: true
};
