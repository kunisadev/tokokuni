/**
 * TOKOKUNI CORE ENGINE v2
 * Mengelola katalog produk, detail produk, generator kode gratis,
 * verifikasi kode akses unik (GitHub & Google Drive), integrasi Mayar,
 * animasi scroll-reveal, scroll progress bar, & chat widget non-intrusif.
 */
(function () {
  const CFG = window.TOKOKUNI_CONFIG || {};
  const CACHE_KEY = "tokokuni_catalog_cache_v1";

  const DEMO_PRODUCTS = [
    {
      id_produk: "KUNI-001",
      nama_produk: "Template Dashboard Keuangan & Anggaran Excel/Sheets",
      kategori: "Template",
      tipe_harga: "GRATIS",
      harga: 0,
      harga_coret: 49000,
      deskripsi_singkat: "Template pencatatan pemasukan, pengeluaran, dan visualisasi grafik otomatis yang siap pakai di Google Sheets maupun Excel.",
      deskripsi_lengkap: "Dirancang untuk membantu Anda merapikan pencatatan keuangan pribadi maupun usaha kecil secara terstruktur.\n\nFile tersedia langsung di Google Drive dan dapat disalin ke akun Anda dalam hitungan detik setelah mendapatkan kode akses gratis.",
      fitur: "Formula otomatis tanpa ribet|Grafik ringkasan bulanan|Bisa dibuka di HP, Tablet, dan PC|Panduan pemakaian singkat",
      thumbnail_url: "",
      jenis_akses: "GDRIVE",
      link_mayar: "",
      status: "AKTIF",
      unggulan: "YA",
      _demo_link: "https://drive.google.com/"
    },
    {
      id_produk: "KUNI-002",
      nama_produk: "Simulasi Tryout Interaktif & Bank Soal Web App",
      kategori: "Edukasi",
      tipe_harga: "BERBAYAR",
      harga: 35000,
      harga_coret: 75000,
      deskripsi_singkat: "Akses aplikasi simulasi latihan soal berbasis web dengan timer otomatis, skor instan, dan pembahasan lengkap.",
      deskripsi_lengkap: "Aplikasi web ringan berbasis GitHub Pages yang bisa diakses kapan saja dari browser HP maupun laptop.\n\nSetelah pembayaran melalui Mayar (GoPay, QRIS, DANA, atau Transfer Bank), kode akses unik Anda akan langsung aktif untuk membuka link aplikasi.",
      fitur: "Akses web instan tanpa install aplikasi|Timer ujian & penilaian otomatis|Pembahasan detail tiap soal|Kode akses unik pribadi",
      thumbnail_url: "",
      jenis_akses: "GITHUB",
      link_mayar: "https://mayar.id/",
      status: "AKTIF",
      unggulan: "YA",
      _demo_link: "https://github.com/"
    },
    {
      id_produk: "KUNI-003",
      nama_produk: "Paket Modul Belajar & Checklist Produktivitas PDF",
      kategori: "E-Book",
      tipe_harga: "GRATIS",
      harga: 0,
      harga_coret: 0,
      deskripsi_singkat: "Kumpulan lembar kerja cetak dan panduan terstruktur untuk menyusun jadwal belajar harian secara konsisten.",
      deskripsi_lengkap: "Cocok untuk pelajar, mahasiswa, maupun pekerja yang ingin membangun kebiasaan fokus harian. Tersedia dalam format PDF beresolusi tinggi di Google Drive.",
      fitur: "Format PDF siap cetak A4 & A5|Desain minimalis nyaman di mata|Gratis selamanya dengan kode unik",
      thumbnail_url: "",
      jenis_akses: "GDRIVE",
      link_mayar: "",
      status: "AKTIF",
      unggulan: "TIDAK",
      _demo_link: "https://drive.google.com/"
    }
  ];

  function formatRupiah(num) {
    const n = Number(num) || 0;
    if (n <= 0) return "Gratis";
    return "Rp" + n.toLocaleString("id-ID");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getParam(name) {
    return new URLSearchParams(window.location.search).get(name) || "";
  }

  function accessBadgeLabel(jenis) {
    const j = String(jenis || "").toUpperCase();
    if (j === "GDRIVE" || j === "DRIVE") return "Google Drive";
    if (j === "GITHUB") return "GitHub App / File";
    return "Akses Digital";
  }

  function initMotionEffects() {
    const progressEl = document.getElementById("scrollProgress");
    const navbarEl = document.querySelector(".navbar");

    window.addEventListener(
      "scroll",
      () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (progressEl && docHeight > 0) {
          progressEl.style.width = Math.min(100, (scrollTop / docHeight) * 100) + "%";
        }
        if (navbarEl) {
          navbarEl.classList.toggle("scrolled", scrollTop > 16);
        }
      },
      { passive: true }
    );

    const revealEls = document.querySelectorAll(".reveal");
    if (!revealEls.length) return;

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("in-view"));
    }
  }

  async function fetchCatalog() {
    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");
      if (cached && Date.now() - cached.time < 120000 && Array.isArray(cached.products)) {
        return cached;
      }
    } catch (_) {}

    if (CFG.appsScriptUrl) {
      try {
        const res = await fetch(`${CFG.appsScriptUrl}?action=getCatalog`, {
          method: "GET",
          redirect: "follow"
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.ok && Array.isArray(data.products) && data.products.length > 0) {
            const payload = {
              products: data.products,
              settings: data.settings || {},
              isDemo: false,
              time: Date.now()
            };
            sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
            return payload;
          }
        }
      } catch (err) {
        console.warn("GAS API belum merespons JSON, mencoba fallback sheet:", err);
      }
    }

    if (CFG.publishedSheetUrl) {
      try {
        const csvUrl = CFG.publishedSheetUrl.replace(/\/pubhtml.*$/, "/pub?output=csv");
        const res = await fetch(csvUrl);
        if (res.ok) {
          const text = await res.text();
          const parsed = parseProductsFromCsv(text);
          if (parsed.length > 0) {
            const payload = {
              products: parsed,
              settings: {},
              isDemo: false,
              time: Date.now()
            };
            sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
            return payload;
          }
        }
      } catch (err) {
        console.warn("Fallback CSV gagal dibaca:", err);
      }
    }

    return {
      products: CFG.enableDemoFallback ? DEMO_PRODUCTS : [],
      settings: {},
      isDemo: true,
      time: Date.now()
    };
  }

  function parseCsvRows(text) {
    const rows = [];
    let row = [];
    let cell = "";
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const next = text[i + 1];
      if (ch === '"' && inQuotes && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = !inQuotes;
      } else if (ch === "," && !inQuotes) {
        row.push(cell.trim());
        cell = "";
      } else if ((ch === "\n" || ch === "\r") && !inQuotes) {
        if (ch === "\r" && next === "\n") i++;
        row.push(cell.trim());
        if (row.some(Boolean)) rows.push(row);
        row = [];
        cell = "";
      } else {
        cell += ch;
      }
    }
    if (cell.length || row.length) {
      row.push(cell.trim());
      if (row.some(Boolean)) rows.push(row);
    }
    return rows;
  }

  function parseProductsFromCsv(csvText) {
    const rows = parseCsvRows(csvText);
    if (rows.length < 2) return [];
    const headers = rows[0].map((h) => h.toLowerCase().trim());
    if (!headers.includes("id_produk") || !headers.includes("nama_produk")) return [];
    const list = [];
    for (let i = 1; i < rows.length; i++) {
      const obj = {};
      headers.forEach((h, idx) => {
        if (h !== "link_tujuan") {
          obj[h] = rows[i][idx] || "";
        }
      });
      if (obj.id_produk && String(obj.status || "AKTIF").toUpperCase() === "AKTIF") {
        obj.harga = Number(obj.harga) || 0;
        obj.harga_coret = Number(obj.harga_coret) || 0;
        list.push(obj);
      }
    }
    return list;
  }

  async function postToGas(payload) {
    const res = await fetch(CFG.appsScriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow"
    });
    if (!res.ok) throw new Error("Server tidak merespons.");
    return await res.json();
  }

  function applySettings(settings) {
    if (!settings) return;
    if (settings.whatsapp_admin) CFG.whatsappNumber = settings.whatsapp_admin;
    if (settings.nama_admin) CFG.ownerName = settings.nama_admin;
    if (settings.jam_operasional) CFG.operatingHours = settings.jam_operasional;
    if (settings.banner_promo) {
      const bar = document.getElementById("announcementBar");
      if (bar) bar.innerHTML = settings.banner_promo;
    }
  }

  function initNavbar() {
    const toggle = document.getElementById("menuToggle");
    const mobileMenu = document.getElementById("mobileMenu");
    if (toggle && mobileMenu) {
      toggle.addEventListener("click", () => {
        mobileMenu.classList.toggle("open");
      });
    }

    const openBtns = document.querySelectorAll("[data-open-code-modal]");
    const modal = document.getElementById("quickCodeModal");
    const closeBtn = document.getElementById("closeQuickCodeModal");
    const form = document.getElementById("quickCodeForm");

    if (modal) {
      openBtns.forEach((btn) =>
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          modal.classList.add("open");
        })
      );
      if (closeBtn) closeBtn.addEventListener("click", () => modal.classList.remove("open"));
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("open");
      });
    }

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const code = (document.getElementById("quickCodeInput").value || "").trim().toUpperCase();
        if (!code) return;
        window.location.href = `sukses.html?kode=${encodeURIComponent(code)}`;
      });
    }
  }

  function initChatWidget(contextProductName) {
    if (document.getElementById("tokokuniChatWidget")) return;

    const wrap = document.createElement("div");
    wrap.id = "tokokuniChatWidget";
    wrap.className = "chat-widget";
    wrap.innerHTML = `
      <div class="chat-drawer" id="chatDrawer" aria-hidden="true">
        <div class="chat-header">
          <div>
            <div class="chat-header-title">Chat ${escapeHtml(CFG.ownerName || "Admin tokokuni")}</div>
            <div class="chat-header-sub">${escapeHtml(CFG.operatingHours || "Respon cepat via WhatsApp")}</div>
          </div>
          <button type="button" class="chat-close" id="chatCloseBtn" aria-label="Tutup chat">&times;</button>
        </div>
        <div class="chat-body">
          <div class="chat-bubble">
            Halo! Ada yang bisa dibantu soal produk digital, kode akses, atau pembayaran Mayar di <strong>tokokuni</strong>?
          </div>
          <div class="chat-quick-list">
            <button type="button" class="chat-quick-btn" data-quick="Halo admin tokokuni, saya mau tanya cara akses produk.">Cara akses produk</button>
            <button type="button" class="chat-quick-btn" data-quick="Halo admin tokokuni, saya sudah bayar via Mayar tapi kode belum masuk.">Bantuan pembayaran Mayar</button>
            <button type="button" class="chat-quick-btn" data-quick="Halo admin tokokuni, apakah bisa request produk digital tertentu?">Tanya produk</button>
          </div>
          <form class="chat-form" id="chatForm">
            <input type="text" id="chatMessageInput" placeholder="Tulis pesan singkat..." required />
            <button type="submit">Kirim</button>
          </form>
        </div>
      </div>
      <button type="button" class="chat-fab" id="chatFabBtn" aria-label="Chat Pemilik Toko">
        <span class="chat-dot"></span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
        <span class="chat-fab-text">Tanya Admin</span>
      </button>
    `;

    document.body.appendChild(wrap);

    const drawer = document.getElementById("chatDrawer");
    const fab = document.getElementById("chatFabBtn");
    const closeBtn = document.getElementById("chatCloseBtn");
    const form = document.getElementById("chatForm");
    const input = document.getElementById("chatMessageInput");

    function sendToWa(message) {
      const phone = String(CFG.whatsappNumber || "").replace(/[^0-9]/g, "");
      const suffix = contextProductName ? `\n(Produk: ${contextProductName})` : "";
      const url = `https://wa.me/${phone}?text=${encodeURIComponent(message + suffix)}`;
      window.open(url, "_blank", "noopener");
    }

    fab.addEventListener("click", () => {
      const isOpen = drawer.classList.toggle("open");
      drawer.setAttribute("aria-hidden", String(!isOpen));
      if (isOpen) input.focus();
    });

    closeBtn.addEventListener("click", () => {
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
    });

    wrap.querySelectorAll(".chat-quick-btn").forEach((btn) => {
      btn.addEventListener("click", () => sendToWa(btn.dataset.quick));
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = input.value.trim();
      if (!msg) return;
      sendToWa(msg);
      input.value = "";
    });
  }

  async function initIndexPage() {
    const grid = document.getElementById("productGrid");
    if (!grid) return;

    const searchInput = document.getElementById("searchInput");
    const categorySelect = document.getElementById("categorySelect");
    const filterButtons = document.querySelectorAll("[data-price-filter]");
    const countLabel = document.getElementById("productCount");
    const demoBanner = document.getElementById("demoBanner");

    let allProducts = [];
    let activePrice = "ALL";
    let activeCategory = "ALL";
    let searchTerm = "";

    const data = await fetchCatalog();
    applySettings(data.settings);
    allProducts = data.products;

    if (data.isDemo && demoBanner) {
      demoBanner.classList.add("visible");
    }

    const categories = Array.from(new Set(allProducts.map((p) => p.kategori).filter(Boolean))).sort();
    categories.forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat;
      opt.textContent = cat;
      categorySelect.appendChild(opt);
    });

    function render() {
      const filtered = allProducts.filter((p) => {
        const isFree = String(p.tipe_harga).toUpperCase() === "GRATIS" || Number(p.harga) <= 0;
        if (activePrice === "GRATIS" && !isFree) return false;
        if (activePrice === "BERBAYAR" && isFree) return false;
        if (activeCategory !== "ALL" && p.kategori !== activeCategory) return false;
        if (searchTerm) {
          const hay = `${p.nama_produk} ${p.kategori} ${p.deskripsi_singkat}`.toLowerCase();
          if (!hay.includes(searchTerm)) return false;
        }
        return true;
      });

      if (countLabel) {
        countLabel.textContent = `Menampilkan ${filtered.length} produk digital`;
      }

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div style="grid-column:1/-1; text-align:center; padding:48px 20px; background:#fff; border:1px solid var(--border-soft); border-radius:16px;">
            <h3 style="color:var(--text-main); margin-bottom:6px;">Produk tidak ditemukan</h3>
            <p style="color:var(--text-muted); font-size:0.9rem;">Coba ubah kata kunci pencarian atau pilih filter lainnya.</p>
          </div>
        `;
        return;
      }

      grid.innerHTML = filtered
        .map((p, index) => {
          const isFree = String(p.tipe_harga).toUpperCase() === "GRATIS" || Number(p.harga) <= 0;
          const thumbHtml = p.thumbnail_url
            ? `<img src="${escapeHtml(p.thumbnail_url)}" alt="${escapeHtml(p.nama_produk)}" loading="lazy">`
            : `<div class="thumb-placeholder">
                 <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                 <span>${escapeHtml(p.kategori || "Produk Digital")}</span>
               </div>`;

          const strikeHtml =
            Number(p.harga_coret) > Number(p.harga)
              ? `<span class="price-strike">${formatRupiah(p.harga_coret)}</span>`
              : "";

          const delay = Math.min(index * 70, 420);

          return `
            <article class="product-card" style="animation-delay:${delay}ms;">
              <a href="produk.html?id=${encodeURIComponent(p.id_produk)}" class="product-thumb">
                ${thumbHtml}
                <div class="badge-row">
                  <span class="badge ${isFree ? "badge-free" : "badge-paid"}">
                    ${isFree ? "Gratis" : "Premium"}
                  </span>
                  <span class="badge badge-source">${escapeHtml(accessBadgeLabel(p.jenis_akses))}</span>
                </div>
              </a>
              <div class="product-body">
                <div class="product-cat">${escapeHtml(p.kategori || "Digital")}</div>
                <h3 class="product-title">
                  <a href="produk.html?id=${encodeURIComponent(p.id_produk)}">${escapeHtml(p.nama_produk)}</a>
                </h3>
                <p class="product-desc">${escapeHtml(p.deskripsi_singkat || "")}</p>
                <div class="product-footer">
                  <div class="price-wrap">
                    ${strikeHtml}
                    <span class="price-main ${isFree ? "is-free" : ""}">${isFree ? "Gratis" : formatRupiah(p.harga)}</span>
                  </div>
                  <a href="produk.html?id=${encodeURIComponent(p.id_produk)}" class="btn btn-primary btn-sm">
                    ${isFree ? "Ambil Gratis" : "Lihat Detail"}
                  </a>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activePrice = btn.dataset.priceFilter;
        render();
      });
    });

    if (categorySelect) {
      categorySelect.addEventListener("change", (e) => {
        activeCategory = e.target.value;
        render();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchTerm = e.target.value.trim().toLowerCase();
        render();
      });
    }

    render();
    initChatWidget();
  }

  async function initProductPage() {
    const root = document.getElementById("productDetailRoot");
    if (!root) return;

    const id = getParam("id");
    const data = await fetchCatalog();
    applySettings(data.settings);

    const product = data.products.find((p) => String(p.id_produk) === String(id)) || data.products[0];

    if (!product) {
      root.innerHTML = `
        <div class="detail-card" style="text-align:center; max-width:560px; margin:40px auto;">
          <h2>Produk tidak ditemukan</h2>
          <p style="margin:10px 0 20px; color:var(--text-muted);">Produk mungkin telah dihapus atau tautan tidak sesuai.</p>
          <a href="index.html" class="btn btn-primary">Kembali ke Katalog</a>
        </div>
      `;
      initChatWidget();
      return;
    }

    document.title = `${product.nama_produk} — tokokuni`;
    const isFree = String(product.tipe_harga).toUpperCase() === "GRATIS" || Number(product.harga) <= 0;
    const features = String(product.fitur || "")
      .split("|")
      .map((s) => s.trim())
      .filter(Boolean);

    const coverHtml = product.thumbnail_url
      ? `<img src="${escapeHtml(product.thumbnail_url)}" alt="${escapeHtml(product.nama_produk)}">`
      : `<div class="thumb-placeholder" style="font-size:1.05rem;">
           <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
           <span>${escapeHtml(product.nama_produk)}</span>
         </div>`;

    const actionHtml = isFree
      ? `
        <div id="panelPrimary">
          <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:14px;">
            Produk ini <strong>Gratis</strong>. Isi nama & email singkat di bawah ini untuk membuat <strong>kode akses unik otomatis</strong>.
          </p>
          <form id="freeClaimForm">
            <div class="form-group">
              <label class="form-label" for="claimName">Nama Lengkap</label>
              <input class="form-input" id="claimName" type="text" placeholder="Contoh: Budi Santoso" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="claimEmail">Email Aktif</label>
              <input class="form-input" id="claimEmail" type="email" placeholder="nama@email.com" required>
            </div>
            <button type="submit" class="btn btn-primary btn-lg btn-block" id="btnGenerateFree">
              Generate Kode Akses Gratis
            </button>
          </form>
          <div id="freeAlert" class="alert"></div>
        </div>
      `
      : `
        <div id="panelPrimary">
          <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:16px;">
            Selesaikan pembayaran melalui <strong>Mayar</strong>. Kode akses unik akan dibuat otomatis setelah pembayaran terkonfirmasi.
          </p>
          ${
            product.link_mayar
              ? `<a href="${escapeHtml(product.link_mayar)}" target="_blank" rel="noopener" class="btn btn-primary btn-lg btn-block">
                   Beli Sekarang via Mayar
                 </a>`
              : `<button type="button" class="btn btn-primary btn-lg btn-block" id="btnBuyWaFallback">
                   Pesan & Bayar via Admin
                 </button>`
          }
          <div class="payment-badges">
            <span class="pay-chip">QRIS</span>
            <span class="pay-chip">GoPay</span>
            <span class="pay-chip">DANA</span>
            <span class="pay-chip">OVO</span>
            <span class="pay-chip">Transfer VA</span>
          </div>
          <div class="alert alert-info show" style="margin-top:16px;">
            Sudah selesai bayar di Mayar? Klik tab <strong>"Punya Kode"</strong> atau buka halaman <a href="sukses.html?id=${encodeURIComponent(product.id_produk)}&status=paid" style="text-decoration:underline; font-weight:600;">Cek Pembayaran</a>.
          </div>
        </div>
      `;

    root.innerHTML = `
      <nav class="breadcrumb">
        <a href="index.html">Beranda</a>
        <span>/</span>
        <span>${escapeHtml(product.kategori || "Produk")}</span>
        <span>/</span>
        <strong style="color:var(--text-main);">${escapeHtml(product.nama_produk)}</strong>
      </nav>

      <div class="detail-layout">
        <div class="detail-card">
          <div class="detail-cover">${coverHtml}</div>
          <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
            <span class="badge ${isFree ? "badge-free" : "badge-paid"}">${isFree ? "Akses Gratis" : "Produk Premium"}</span>
            <span class="badge badge-source">${escapeHtml(accessBadgeLabel(product.jenis_akses))}</span>
            <span class="badge" style="background:var(--primary-50); color:var(--primary-800); border:1px solid var(--primary-100);">${escapeHtml(product.kategori || "Digital")}</span>
          </div>
          <h1 class="detail-title">${escapeHtml(product.nama_produk)}</h1>
          <div class="detail-prose">${escapeHtml(product.deskripsi_lengkap || product.deskripsi_singkat)}</div>

          ${
            features.length
              ? `
                <h2 style="font-size:1.06rem; color:var(--text-main); margin-bottom:6px;">Yang Akan Anda Dapatkan</h2>
                <ul class="feature-list">
                  ${features.map((f) => `<li><span class="feature-check">✓</span><span>${escapeHtml(f)}</span></li>`).join("")}
                </ul>
              `
              : ""
          }
        </div>

        <aside class="detail-card sticky-box">
          <div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:4px;">
            <span style="font-size:0.84rem; color:var(--text-muted); font-weight:500;">Harga Produk</span>
            <span style="font-size:0.78rem; color:var(--primary-600); font-weight:600; font-family:var(--font-display);">ID: ${escapeHtml(product.id_produk)}</span>
          </div>
          <div style="display:flex; align-items:baseline; gap:10px;">
            <div style="font-family:var(--font-display); font-size:1.85rem; font-weight:700; color:${isFree ? "#15803D" : "var(--primary-800)"};">
              ${isFree ? "Gratis" : formatRupiah(product.harga)}
            </div>
            ${
              Number(product.harga_coret) > Number(product.harga)
                ? `<span class="price-strike" style="font-size:0.94rem;">${formatRupiah(product.harga_coret)}</span>`
                : ""
            }
          </div>

          <div class="tab-switcher">
            <button type="button" class="tab-btn active" id="tabBtnGet">${isFree ? "Klaim Gratis" : "Beli Produk"}</button>
            <button type="button" class="tab-btn" id="tabBtnRedeem">Punya Kode</button>
          </div>

          ${actionHtml}

          <div id="panelRedeem" style="display:none;">
            <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:14px;">
              Masukkan kode unik Anda untuk membuka tautan <strong>${escapeHtml(accessBadgeLabel(product.jenis_akses))}</strong>.
            </p>
            <form id="redeemForm">
              <div class="form-group">
                <label class="form-label" for="redeemCodeInput">Kode Akses Unik</label>
                <input class="form-input code-input" id="redeemCodeInput" type="text" placeholder="KUNI-XXXX-XXXXXX" required>
              </div>
              <button type="submit" class="btn btn-primary btn-lg btn-block" id="btnRedeem">
                Verifikasi & Buka Produk
              </button>
            </form>
            <div id="redeemAlert" class="alert"></div>
          </div>
        </aside>
      </div>
    `;

    const tabGet = document.getElementById("tabBtnGet");
    const tabRedeem = document.getElementById("tabBtnRedeem");
    const panelPrimary = document.getElementById("panelPrimary");
    const panelRedeem = document.getElementById("panelRedeem");

    tabGet.addEventListener("click", () => {
      tabGet.classList.add("active");
      tabRedeem.classList.remove("active");
      panelPrimary.style.display = "block";
      panelRedeem.style.display = "none";
    });

    tabRedeem.addEventListener("click", () => {
      tabRedeem.classList.add("active");
      tabGet.classList.remove("active");
      panelPrimary.style.display = "none";
      panelRedeem.style.display = "block";
    });

    const freeForm = document.getElementById("freeClaimForm");
    if (freeForm) {
      freeForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const btn = document.getElementById("btnGenerateFree");
        const alertBox = document.getElementById("freeAlert");
        const nama = document.getElementById("claimName").value.trim();
        const email = document.getElementById("claimEmail").value.trim();

        btn.disabled = true;
        btn.textContent = "Membuat kode unik...";
        alertBox.className = "alert";

        try {
          if (data.isDemo) {
            const demoCode = "KUNI-FREE-" + Math.random().toString(36).substring(2, 8).toUpperCase();
            sessionStorage.setItem("tokokuni_demo_access", JSON.stringify({
              kode: demoCode,
              id_produk: product.id_produk,
              nama_produk: product.nama_produk,
              jenis_akses: product.jenis_akses,
              link_tujuan: product._demo_link || "https://drive.google.com/",
              nama_pembeli: nama
            }));
            window.location.href = `sukses.html?kode=${encodeURIComponent(demoCode)}&id=${encodeURIComponent(product.id_produk)}&demo=1`;
            return;
          }

          const res = await postToGas({
            action: "generateFreeCode",
            id_produk: product.id_produk,
            nama_pembeli: nama,
            email_pembeli: email
          });

          if (res.ok && res.kode_unik) {
            window.location.href = `sukses.html?kode=${encodeURIComponent(res.kode_unik)}&id=${encodeURIComponent(product.id_produk)}`;
          } else {
            throw new Error(res.message || "Gagal membuat kode gratis.");
          }
        } catch (err) {
          alertBox.textContent = err.message || "Terjadi kendala koneksi ke server. Coba lagi sebentar.";
          alertBox.className = "alert alert-error show";
          btn.disabled = false;
          btn.textContent = "Generate Kode Akses Gratis";
        }
      });
    }

    const btnBuyWa = document.getElementById("btnBuyWaFallback");
    if (btnBuyWa) {
      btnBuyWa.addEventListener("click", () => {
        const phone = String(CFG.whatsappNumber || "").replace(/[^0-9]/g, "");
        const msg = `Halo admin tokokuni, saya ingin membeli produk "${product.nama_produk}" (${formatRupiah(product.harga)}).`;
        window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
      });
    }

    const redeemForm = document.getElementById("redeemForm");
    if (redeemForm) {
      redeemForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const code = document.getElementById("redeemCodeInput").value.trim().toUpperCase();
        if (!code) return;
        window.location.href = `sukses.html?kode=${encodeURIComponent(code)}&id=${encodeURIComponent(product.id_produk)}`;
      });
    }

    initChatWidget(product.nama_produk);
  }

  async function initSuccessPage() {
    const root = document.getElementById("successRoot");
    if (!root) return;

    const kodeParam = getParam("kode").trim().toUpperCase();
    const idParam = getParam("id").trim();
    const statusParam = getParam("status").trim().toLowerCase();
    const isDemoParam = getParam("demo") === "1";

    fetchCatalog().then((d) => {
      applySettings(d.settings);
      initChatWidget();
    });

    const codeInput = document.getElementById("verifyCodeInput");
    const verifyForm = document.getElementById("verifyCodeForm");
    const emailClaimForm = document.getElementById("emailClaimForm");
    const mayarBox = document.getElementById("mayarLookupBox");
    const resultArea = document.getElementById("accessResultArea");
    const statusBanner = document.getElementById("successStatusBanner");

    if (statusParam === "paid" && mayarBox) {
      mayarBox.style.display = "block";
    }

    async function verifyAndRender(kode) {
      if (!kode) return;
      if (codeInput) codeInput.value = kode;

      resultArea.innerHTML = `
        <div class="alert alert-info show" style="text-align:center;">
          Memverifikasi kode <strong>${escapeHtml(kode)}</strong> ke server tokokuni...
        </div>
      `;

      if (isDemoParam) {
        try {
          const demoObj = JSON.parse(sessionStorage.getItem("tokokuni_demo_access") || "null");
          if (demoObj && demoObj.kode === kode) {
            renderUnlocked(demoObj);
            return;
          }
        } catch (_) {}
      }

      try {
        const res = await postToGas({
          action: "verifyCode",
          kode_unik: kode,
          id_produk: idParam
        });

        if (res.ok && res.link_tujuan) {
          renderUnlocked({
            kode: res.kode_unik || kode,
            nama_produk: res.nama_produk,
            jenis_akses: res.jenis_akses,
            link_tujuan: res.link_tujuan,
            nama_pembeli: res.nama_pembeli,
            sisa_akses: res.sisa_akses
          });
        } else {
          resultArea.innerHTML = `
            <div class="alert alert-error show">
              <strong>Kode tidak dapat diverifikasi:</strong> ${escapeHtml(res.message || "Kode tidak ditemukan atau belum aktif.")}
            </div>
          `;
        }
      } catch (err) {
        resultArea.innerHTML = `
          <div class="alert alert-error show">
            Gagal terhubung ke server verifikasi. Pastikan kode Google Apps Script sudah di-deploy dengan akses <em>Anyone</em>, atau hubungi admin melalui tombol chat di pojok kanan bawah.
          </div>
        `;
      }
    }

    function renderUnlocked(info) {
      const isDrive = String(info.jenis_akses || "").toUpperCase().includes("DRIVE");
      const btnText = isDrive ? "Buka / Download di Google Drive" : "Buka Produk Sekarang";
      const helperNote = isDrive
        ? "File tersimpan di Google Drive. Klik tombol di atas untuk melihat atau mengunduh."
        : "Produk berbasis web/GitHub. Klik tombol di atas untuk langsung mengakses.";

      if (statusBanner) {
        statusBanner.textContent = "Akses Berhasil Dibuka!";
      }

      resultArea.innerHTML = `
        <div class="code-ticket">
          <div class="code-ticket-label">Kode Akses Unik Anda (Simpan Baik-Baik)</div>
          <div class="code-ticket-value" id="ticketCodeVal">${escapeHtml(info.kode)}</div>
          <button type="button" class="btn btn-soft btn-sm" id="copyCodeBtn" style="margin-top:14px;">
            Salin Kode Akses
          </button>
        </div>

        <div class="access-vault">
          <div style="font-family:var(--font-display); font-size:0.78rem; font-weight:600; color:var(--primary-600); text-transform:uppercase; letter-spacing:0.06em;">
            ${escapeHtml(accessBadgeLabel(info.jenis_akses))}
          </div>
          <h3 style="font-size:1.22rem; color:var(--text-main); margin:6px 0 8px;">
            ${escapeHtml(info.nama_produk || "Produk Digital tokokuni")}
          </h3>
          <p style="font-size:0.89rem; color:var(--text-muted); margin-bottom:18px;">
            ${helperNote}
          </p>
          <a href="${escapeHtml(info.link_tujuan)}" target="_blank" rel="noopener" class="btn btn-primary btn-lg">
            ${btnText} &rarr;
          </a>
          ${
            info.sisa_akses
              ? `<div style="font-size:0.8rem; color:var(--text-muted); margin-top:12px;">Sisa kuota verifikasi kode ini: <strong>${escapeHtml(info.sisa_akses)}</strong></div>`
              : ""
          }
        </div>
      `;

      const copyBtn = document.getElementById("copyCodeBtn");
      if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(info.kode);
            copyBtn.textContent = "✓ Kode Tersalin!";
            setTimeout(() => (copyBtn.textContent = "Salin Kode Akses"), 2000);
          } catch (_) {
            copyBtn.textContent = "Salin manual kode di atas";
          }
        });
      }
    }

    if (verifyForm) {
      verifyForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const code = (codeInput.value || "").trim().toUpperCase();
        if (code) verifyAndRender(code);
      });
    }

    if (emailClaimForm) {
      emailClaimForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = document.getElementById("mayarEmailInput").value.trim();
        const emailAlert = document.getElementById("emailClaimAlert");
        const btn = document.getElementById("btnClaimEmail");

        btn.disabled = true;
        btn.textContent = "Mencari transaksi Mayar...";
        emailAlert.className = "alert";

        try {
          const res = await postToGas({
            action: "claimByEmail",
            email_pembeli: email,
            id_produk: idParam
          });
          if (res.ok && res.kode_unik) {
            emailAlert.textContent = `Kode ditemukan: ${res.kode_unik}. Membuka akses...`;
            emailAlert.className = "alert alert-success show";
            verifyAndRender(res.kode_unik);
          } else {
            emailAlert.textContent = res.message || "Pembayaran belum tercatat untuk email ini. Jika baru saja bayar, tunggu 15 detik lalu coba lagi atau chat admin.";
            emailAlert.className = "alert alert-error show";
          }
        } catch (err) {
          emailAlert.textContent = "Gagal menghubungi server. Silakan hubungi admin lewat tombol chat.";
          emailAlert.className = "alert alert-error show";
        } finally {
          btn.disabled = false;
          btn.textContent = "Cek Kode dari Pembayaran Mayar";
        }
      });
    }

    if (kodeParam) {
      verifyAndRender(kodeParam);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initNavbar();
    initMotionEffects();
    initIndexPage();
    initProductPage();
    initSuccessPage();
  });
})();
