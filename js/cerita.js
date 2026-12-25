/* Zerodeo, prototipe scrollytelling. Semua teks varian diambil dari KONTEN.md; jangan menambah klaim di sini. */
(function () {
  "use strict";

  var VARIAN = [
    {
      id: "crystal-glow", nama: "Crystal Glow", kemasan: "Glow & Shield", tipe: "rollon",
      format: "Roll on 40 ml · for Women", tint: "#F5D3E2", aksen: "#B83E76",
      momen: "kantor", aroma: "Amethyst, feminin, segar", aromaUtama: "Amethyst.",
      untuk: "Kerja kantor. Wanita kantoran dan fashion.", gender: "Khusus wanita",
      hook: "Bantu jaga ketiak kering hingga 48 jam.",
      manfaat: "Bantu mencerahkan dan melembapkan ketiak, terasa halus.",
      wangi: "Amethyst yang lembut. Aman di ruang meeting, nggak ganggu orang sebelah.",
      arbutin: true, cpc: false, bpom: "NA18260900288",
      penuh: "#F29BC1", angka: "#7D0646", kuat: "#F7B3D3", kabut: "#F0409A"
    },
    {
      id: "bright-aura", nama: "Bright Aura", kemasan: "Bright & Confidence", tipe: "spray",
      format: "Spray 60 ml · for Women", tint: "#F3D3E5", aksen: "#A82C72",
      momen: "kantor", aroma: "Floral feminin, segar", aromaUtama: "Floral feminin.",
      untuk: "Kerja kantor. Wanita kantoran, fashion, ibu rumah tangga muda.", gender: "Khusus wanita",
      hook: "Dingin, wangi feminin, dan alpha arbutin yang bantu cerahkan ketiak.",
      manfaat: "Alpha arbutin bantu mencerahkan, ketiak terasa segar dan kering.",
      wangi: "Floral feminin yang tipis, enak dari meeting pagi sampai lembur.",
      arbutin: true, cpc: false, bpom: "NA18260900283",
      penuh: "#C4177A", angka: "#FFD3E8", kuat: "#F5AED4", kabut: "#E8389A"
    },
    {
      id: "daily-active", nama: "Daily Active", kemasan: "Extra Shield", tipe: "rollon",
      format: "Roll on 40 ml", tint: "#F6E8A4", aksen: "#6F5C00",
      momen: "lapangan", aroma: "Bunga moringa, floral", aromaUtama: "Bunga moringa.",
      untuk: "Kerja lapangan. Sales, marketing, driver. Pria dan wanita.", gender: "Pria dan wanita",
      hook: "Dual Active Shield, perlindungan hingga 48 jam di lapangan.",
      manfaat: "Perlindungan harian dari keringat dan bau, bantu melembapkan ketiak.",
      wangi: "Moringa floral yang kalem. Seharian di jalan, nggak bikin enek.",
      arbutin: false, cpc: false, bpom: "NA18260900285",
      penuh: "#FFD21F", angka: "#111111", kuat: "#FFE272", kabut: "#FFB800"
    },
    {
      id: "max-fresh", nama: "Max Fresh", kemasan: "Extra Cooling", tipe: "rollon",
      format: "Roll on 40 ml", tint: "#D5E6F0", aksen: "#1D6CA3",
      momen: "olahraga", aroma: "Mint", aromaUtama: "Mint.",
      untuk: "Olahraga: gym, lari, boxing, hiking. Pria dan wanita.", gender: "Pria dan wanita",
      hook: "Dinginnya kerasa dari olesan pertama.",
      manfaat: "Kontrol keringat intensif dengan sensasi dingin yang lembut.",
      wangi: "Mint tipis. Habis keringetan yang tersisa segar, bukan bau campur parfum.",
      arbutin: false, cpc: false, bpom: "NA18260900286",
      penuh: "#0B5F9E", angka: "#8FD6FF", kuat: "#A5D8F5", kabut: "#35B0F2"
    },
    {
      id: "vital-fresh", nama: "Vital Fresh", kemasan: "Max Fresh & Brightening", tipe: "spray",
      format: "Spray 60 ml", tint: "#CFE2F2", aksen: "#195F9A",
      momen: "olahraga", aroma: "Hideout, unisex", aromaUtama: "Hideout.",
      untuk: "Olahraga: lari, tenis, basket. Pria dan wanita.", gender: "Pria dan wanita",
      hook: "Segar habis lari, ketiak tetap terawat.",
      manfaat: "CPC bantu melawan bau akibat keringat, alpha arbutin bantu mencerahkan.",
      wangi: "Hideout yang tipis, nggak bentrok dengan parfum sehabis olahraga.",
      arbutin: true, cpc: true, bpom: "NA18260900282",
      penuh: "#BFE4FA", angka: "#0E5FA3", kuat: "#A9D3F4", kabut: "#35A6F0"
    },
    {
      id: "zen-protect", nama: "Zen Protect", kemasan: "Bright Confidence", tipe: "spray",
      format: "Spray 60 ml", tint: "#CDE5F5", aksen: "#17639A",
      momen: "olahraga", aroma: "Parfum “lavish”, unisex", aromaUtama: "Lavish, unisex.",
      untuk: "Olahraga berat, indoor dan outdoor. Pria dan wanita.", gender: "Pria dan wanita",
      hook: "Untuk yang geraknya nggak setengah-setengah.",
      manfaat: "CPC bantu melawan bau akibat keringat, alpha arbutin bantu mencerahkan.",
      wangi: "Lavish unisex yang lembut, pas dipakai pria maupun wanita.",
      arbutin: true, cpc: true, bpom: "NA18260900281",
      penuh: "#14598C", angka: "#FFD91A", kuat: "#A9D3EE", kabut: "#FFFFFF"
    }
  ];

  var PERSONA = [
    { nama: "Pekerja kantoran", varian: ["daily-active", "crystal-glow", "vital-fresh", "bright-aura"] },
    { nama: "Pekerja lapangan", varian: ["daily-active", "max-fresh", "zen-protect"] },
    { nama: "Olahraga indoor", varian: ["max-fresh", "zen-protect"] },
    { nama: "Olahraga outdoor", varian: ["max-fresh", "zen-protect", "vital-fresh"] },
    { nama: "Olahraga berat", varian: ["max-fresh", "zen-protect"] },
    { nama: "Fashion", varian: ["crystal-glow", "bright-aura", "vital-fresh"] },
    { nama: "Ibu rumah tangga muda", varian: ["crystal-glow", "bright-aura", "zen-protect"] }
  ];

  var MOMEN = {
    kantor: { label: "Kerja kantor", persona: ["Pekerja kantoran"], video: "img/video/kantor.mp4", poster: "img/video/kantor-poster.webp" },
    lapangan: { label: "Kerja lapangan", persona: ["Pekerja lapangan"], video: "img/video/lapangan.mp4", poster: "img/video/lapangan-poster.webp" },
    olahraga: { label: "Olahraga", persona: ["Olahraga indoor", "Olahraga outdoor", "Olahraga berat"], video: "img/video/olahraga.mp4", poster: "img/video/olahraga-poster.webp" }
  };
  /* Video pembuka: reel (kantor, gudang, tinju). HP pakai potongan tegak. */
  var REEL = {
    lebar: { video: "img/video/reel.mp4", poster: "img/video/reel-poster.webp" },
    tegak: { video: "img/video/reel-tegak.mp4", poster: "img/video/reel-tegak-poster.webp" }
  };

  /* Tautan toko. Isi di sini saja (lihat KONTEN.md). Tautan varian yang kosong otomatis jatuh ke halaman toko;
     halaman toko yang kosong membuat tombolnya tertulis "Tautan menyusul". */
  var TOKO = [
    {
      id: "shopee", nama: "Shopee", logo: "img/logo/shopee.svg", toko: "https://shopee.co.id/zerodeo.official",
      varian: {
        "crystal-glow": "https://shopee.co.id/product/1937763407/48321273547",
        "bright-aura": "https://shopee.co.id/product/1937763407/57671268111",
        "daily-active": "https://shopee.co.id/product/1937763407/40736537079",
        "max-fresh": "https://shopee.co.id/product/1937763407/57521247399",
        "vital-fresh": "https://shopee.co.id/product/1937763407/42686617645",
        "zen-protect": "https://shopee.co.id/product/1937763407/43186613325"
      }
    },
    {
      id: "tiktok", nama: "TikTok Shop / Tokopedia", logo: "img/logo/tiktok.svg", toko: "https://vt.tiktok.com/ZSGtBfcn1/?page=Mall",
      varian: { "crystal-glow": "", "bright-aura": "", "daily-active": "", "max-fresh": "", "vital-fresh": "", "zen-protect": "" }
    }
  ];

  /* Botol terurai per varian: hasil potongan render terurai (img/urai/). Satuan: tinggi botol tertutup.
     l/w/h: posisi kiri dari tengah, lebar, tinggi; yc: atas saat tertutup; yo: atas saat terurai;
     lebih: tambahan tinggi saat terurai. Varian tanpa data memakai foto tutup terbuka biasa. */
  var URAI = {"daily-active":{"lebih":0.7638,"lapis":[{"n":"bola","z":1,"l":-0.1721,"w":0.3442,"h":0.3386,"yc":0.1171,"yo":-0.2463},{"n":"badan","z":2,"l":-0.261,"w":0.5231,"h":0.838,"yc":0.162,"yo":0.162},{"n":"tutup","z":4,"l":-0.2491,"w":0.4993,"h":0.4775,"yc":-0.0155,"yo":-0.7638}]},"bright-aura":{"lebih":0.6171,"lapis":[{"n":"selang","z":1,"l":-0.0197,"w":0.0413,"h":0.0825,"yc":0.4021,"yo":0.2044},{"n":"badan","z":2,"l":-0.1732,"w":0.3474,"h":0.7131,"yc":0.2869,"yo":0.2869},{"n":"pump","z":3,"l":-0.107,"w":0.214,"h":0.3791,"yc":0.023,"yo":-0.1747},{"n":"tutup","z":4,"l":-0.1224,"w":0.2476,"h":0.4021,"yc":0.0,"yo":-0.6171}]},"crystal-glow":{"lebih":0.5528,"lapis":[{"n":"bola","z":1,"l":-0.1775,"w":0.3541,"h":0.3426,"yc":0.1795,"yo":-0.0413},{"n":"badan","z":2,"l":-0.2687,"w":0.5384,"h":0.6775,"yc":0.3225,"yo":0.3225},{"n":"tutup","z":4,"l":-0.2524,"w":0.5038,"h":0.4685,"yc":0.02,"yo":-0.5528}]},"vital-fresh":{"lebih":0.7037,"lapis":[{"n":"selang","z":1,"l":-0.0203,"w":0.0405,"h":0.1535,"yc":0.4353,"yo":0.1458},{"n":"badan","z":2,"l":-0.1651,"w":0.3311,"h":0.7008,"yc":0.2992,"yo":0.2992},{"n":"pump","z":3,"l":-0.1042,"w":0.2095,"h":0.3707,"yc":0.0647,"yo":-0.2249},{"n":"tutup","z":4,"l":-0.1236,"w":0.2481,"h":0.3823,"yc":0.053,"yo":-0.7037}]},"zen-protect":{"lebih":0.5806,"lapis":[{"n":"selang","z":1,"l":-0.019,"w":0.0398,"h":0.0882,"yc":0.4269,"yo":0.2362},{"n":"badan","z":2,"l":-0.166,"w":0.333,"h":0.6755,"yc":0.3245,"yo":0.3245},{"n":"pump","z":3,"l":-0.1053,"w":0.2106,"h":0.3596,"yc":0.0674,"yo":-0.1233},{"n":"tutup","z":4,"l":-0.1195,"w":0.241,"h":0.4059,"yc":0.021,"yo":-0.5806}]},"max-fresh":{"lebih":0.6265,"lapis":[{"n":"bola","z":1,"l":-0.1989,"w":0.3989,"h":0.3873,"yc":0.1492,"yo":-0.1048},{"n":"badan","z":2,"l":-0.2667,"w":0.5344,"h":0.6889,"yc":0.3111,"yo":0.3111},{"n":"tutup","z":4,"l":-0.255,"w":0.5101,"h":0.4878,"yc":0.0,"yo":-0.6265}]}};

  var byId = {};
  VARIAN.forEach(function (v) { byId[v.id] = v; });

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* Tanpa GSAP atau dengan gerak dikurangi: halaman biasa, botol tampil di tiap bab */
  var diam = reduceMotion || !window.gsap || !window.ScrollTrigger;
  if (diam) root.classList.add("diam");

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function botol(v, keadaan, h) { return "img/botol/" + v.id + "-" + (keadaan || "tutup") + "-" + (h || 1000) + ".webp"; }
  function formatPendek(v) { return v.format.split(" · ")[0]; }
  function alt(v, keadaan) { return "Zerodeo " + v.nama + " " + formatPendek(v).toLowerCase() + (keadaan === "buka" ? ", tutup terbuka" : ""); }

  /* ---------- Teks per varian ---------- */
  function isi(v) {
    if (!v) return {
      pill: "Pilih varian", nama: "Zerodeo", beli: "Beli", kemasan: "", format: "",
      momenLabel: "Belum milih",
      hookKutip: "Pilih dulu, biar ceritanya nyala.",
      manfaat: "Manfaatnya beda-beda tiap varian. Pilih satu, lihat punyamu.",
      aromaUtama: "Wanginya beda-beda.",
      wangi: "Ada amethyst, floral, moringa, mint, hideout, sampai lavish. Semua tipis, nyaman seharian.",
      bpom: "terdaftar untuk keenam varian", untuk: "", formatPendek: "Roll on & spray", formatPendekKecil: "roll on dan spray",
      pakaiJudul: "Oles atau semprot.",
      cocokJudul: "Kamu yang mana?"
    };
    var spray = v.tipe === "spray";
    return {
      pill: v.nama, beli: "Beli " + v.nama, nama: v.nama, kemasan: v.kemasan, format: v.format, manfaat: v.manfaat, wangi: v.wangi, untuk: v.untuk,
      aromaUtama: v.aromaUtama, bpom: v.bpom,
      hookKutip: "“" + v.hook + "”",
      momenLabel: MOMEN[v.momen].label,
      formatPendek: formatPendek(v),
      formatPendekKecil: formatPendek(v).toLowerCase(),
      pakaiJudul: spray ? "Kocok, lalu semprot." : "Oles, lalu tunggu kering.",
      cocokJudul: v.gender ? v.gender + ", buat yang geraknya begini:" : "Buat yang geraknya begini:"
    };
  }

  /* ---------- Pilihan di hero ---------- */
  var grid = document.getElementById("pilih-grid");
  VARIAN.forEach(function (v) {
    grid.appendChild(el("button", {
      "class": "tile", type: "button", role: "radio", "aria-checked": "false", "data-pilih": v.id,
      "data-momen": v.momen, style: "--tile-tint:" + v.tint
    }, [
      el("span", { "class": "tile-box" + (v.tipe === "rollon" ? " is-rollon" : "") }, [
        el("img", { src: botol(v, "tutup", 500), alt: alt(v), width: "250", height: "500" })
      ]),
      el("span", { "class": "tile-nama" }, [document.createTextNode(v.nama), el("small", { text: formatPendek(v) })])
    ]));
  });
  var tiles = Array.prototype.slice.call(grid.querySelectorAll(".tile"));

  /* Sorot varian per momen, memakai tabel persona (satu varian bisa cocok untuk beberapa momen) */
  function cocokMomen(id, m) {
    return PERSONA.some(function (p) { return MOMEN[m].persona.indexOf(p.nama) !== -1 && p.varian.indexOf(id) !== -1; });
  }
  var momenChips = document.querySelectorAll("[data-momen].chip");
  momenChips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var on = chip.getAttribute("aria-pressed") !== "true";
      var m = chip.getAttribute("data-momen");
      momenChips.forEach(function (c) { c.setAttribute("aria-pressed", String(on && c === chip)); });
      tiles.forEach(function (t) { t.classList.toggle("is-redup", on && !cocokMomen(t.getAttribute("data-pilih"), m)); });
      putarLatar(on ? MOMEN[m] : null);
    });
  });

  /* Menu ganti varian di header */
  var ganti = document.querySelector(".ganti");
  var gantiBtn = ganti.querySelector(".ganti-btn");
  var gantiMenu = document.getElementById("ganti-menu");
  VARIAN.forEach(function (v) {
    gantiMenu.appendChild(el("button", { type: "button", role: "menuitemradio", "aria-checked": "false", "data-ganti": v.id }, [
      el("img", { src: botol(v, "tutup", 500), alt: "", width: "28", height: "44" }),
      el("span", null, [el("b", { text: v.nama }), el("small", { text: formatPendek(v) })])
    ]));
  });
  function tutupMenu() { gantiMenu.hidden = true; gantiBtn.setAttribute("aria-expanded", "false"); }
  gantiBtn.addEventListener("click", function () {
    var buka = gantiMenu.hidden;
    gantiMenu.hidden = !buka;
    gantiBtn.setAttribute("aria-expanded", String(buka));
  });
  document.addEventListener("click", function (e) { if (!ganti.contains(e.target)) tutupMenu(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") tutupMenu(); });

  /* ---------- Panel beli ---------- */
  var beli = document.getElementById("panel-beli");
  var beliToko = beli.querySelector(".beli-toko");
  var beliPilihan = beli.querySelector(".beli-pilihan");
  var beliGanti = beli.querySelector(".beli-ganti");
  VARIAN.forEach(function (v) {
    beli.querySelector(".beli-deret").appendChild(el("img", {
      src: botol(v, "tutup", 500), alt: "", width: "26", height: "52", "class": v.tipe === "rollon" ? "is-rollon" : ""
    }));
    beliPilihan.appendChild(el("button", { type: "button", "data-ganti": v.id, "aria-pressed": "false", "aria-label": "Ganti ke " + v.nama }, [
      el("img", { src: botol(v, "tutup", 500), alt: "", width: "20", height: "40" }),
      el("span", { text: v.nama })
    ]));
  });

  function renderBeli() {
    var v = byId[current];
    if (v) {
      var img = beli.querySelector(".beli-img");
      img.src = botol(v, "tutup", 500);
      img.alt = alt(v);
      document.getElementById("beli-judul").textContent = v.nama;
      beli.querySelector(".beli-format").textContent = formatPendek(v) + " · " + v.kemasan;
    } else {
      document.getElementById("beli-judul").textContent = "Semua varian Zerodeo";
    }
    beliPilihan.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(!!v && b.getAttribute("data-ganti") === v.id)); });
    beliToko.textContent = "";
    TOKO.forEach(function (t) {
      var url = (v && t.varian[v.id]) || t.toko;
      var a = el("a", { "class": "toko toko-" + t.id }, [
        el("i", { "aria-hidden": "true" }, [el("img", { src: t.logo, alt: "", width: "20", height: "20" })]),
        document.createTextNode(t.nama)
      ]);
      if (url) {
        a.href = url;
        a.target = "_blank";
        a.rel = "noopener";
        a.appendChild(el("em", { text: "→", "aria-hidden": "true" }));
      } else {
        a.setAttribute("aria-disabled", "true");
        a.appendChild(el("small", { text: "Tautan menyusul" }));
      }
      beliToko.appendChild(a);
    });
  }

  var videoSebelumBeli = false;
  function bukaBeli() {
    renderBeli();
    beliPilihan.hidden = true;
    beliGanti.setAttribute("aria-expanded", "false");
    /* Video latar dijeda selama panel terbuka, supaya efek buram tidak memberatkan HP */
    var vid = document.querySelector(".latar-video");
    videoSebelumBeli = vid && !vid.paused;
    if (videoSebelumBeli) vid.pause();
    root.style.overflow = "hidden";
    if (typeof beli.showModal === "function") beli.showModal(); else beli.setAttribute("open", "");
  }
  function tutupBeli() { if (beli.open) beli.close(); }
  beli.addEventListener("close", function () {
    root.style.overflow = "";
    if (videoSebelumBeli) play(document.querySelector(".latar-video"));
  });
  beli.querySelector(".beli-tutup").addEventListener("click", tutupBeli);
  beli.addEventListener("click", function (e) {
    if (e.target === beli) tutupBeli(); /* ketuk di luar kartu */
    if (e.target.closest('a[aria-disabled="true"]')) e.preventDefault();
  });
  beliGanti.addEventListener("click", function () {
    beliPilihan.hidden = !beliPilihan.hidden;
    beliGanti.setAttribute("aria-expanded", String(!beliPilihan.hidden));
  });
  document.querySelectorAll("[data-buka-beli]").forEach(function (b) { b.addEventListener("click", bukaBeli); });
  /* HP: geser panel ke bawah untuk menutup */
  var tarikY = null;
  beli.addEventListener("touchstart", function (e) { tarikY = beli.scrollTop <= 0 ? e.touches[0].clientY : null; }, { passive: true });
  beli.addEventListener("touchmove", function (e) {
    if (tarikY !== null && e.touches[0].clientY - tarikY > 80) { tarikY = null; tutupBeli(); }
  }, { passive: true });

  /* ---------- Ganti varian ---------- */
  var current = null;
  var hitungUlang = null; /* diisi bagian gerak: hitung ulang pose botol */
  var keadaan = "tutup"; /* tutup terbuka di bab cara pakai */
  var gerak = document.querySelector(".botol-gerak");
  var imgs = gerak.querySelectorAll(".botol-img");
  var video = document.querySelector(".latar-video");
  var latar = document.querySelector(".latar");

  /* Bangun lapisan botol terurai untuk varian ini (kosong kalau belum ada) */
  var uraiBox = gerak.querySelector(".urai");
  function bangunUrai(v) {
    uraiBox.textContent = "";
    var u = v && URAI[v.id];
    if (!u) return;
    uraiBox.style.setProperty("--geser", (u.lebih * 50).toFixed(2)); /* turun separuh tambahan tinggi, supaya tetap di tengah */
    u.lapis.forEach(function (L) {
      var im = el("img", { src: "img/urai/" + v.id + "-" + L.n + ".webp", alt: "" });
      im.style.cssText = "--l:" + L.l + ";--w:" + L.w + ";--h:" + L.h + ";--yc:" + L.yc + ";--dy:" + ((L.yo - L.yc) / L.h).toFixed(4) + ";z-index:" + L.z;
      uraiBox.appendChild(im);
    });
  }

  /* Bab cara pakai: varian dengan data terurai memakai lapisan; lainnya ganti ke foto tutup terbuka */
  var diPakai = false;
  function terapkanPakai() {
    var adaUrai = !!(current && URAI[current]);
    root.classList.toggle("urai-on", diPakai && adaUrai);
    keadaan = diPakai && !adaUrai ? "buka" : "tutup";
    tukarBotol();
  }

  function tukarBotol() {
    var v = byId[current];
    if (!v) return;
    var src = botol(v, keadaan);
    var on = gerak.querySelector(".botol-img.is-on");
    if (on && on.getAttribute("src") === src) return;
    var next = on === imgs[0] ? imgs[1] : imgs[0];
    next.onload = function () {
      next.onload = null;
      next.classList.add("is-on");
      if (on) on.classList.remove("is-on");
    };
    next.src = src;
    if (next.complete && next.naturalWidth) next.onload();
  }

  /* Bab cocok: video orang sesuai momen varian, dalam bingkai sendiri. Baru diunduh saat babnya mendekat. */
  var bingkai = document.querySelector(".bingkai-video");
  var bingkaiDekat = false;
  function pasangBingkai(v) {
    if (!v) return;
    var m = MOMEN[v.momen];
    bingkai.poster = m.poster;
    if (reduceMotion || !bingkaiDekat) return;
    if (bingkai.getAttribute("src") !== m.video) bingkai.src = m.video;
    play(bingkai);
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      bingkaiDekat = entries[0].isIntersecting;
      if (bingkaiDekat) pasangBingkai(byId[current]); else bingkai.pause();
    }, { rootMargin: "50% 0px" }).observe(document.getElementById("cocok"));
  }

  function setVarian(id, opts) {
    var v = byId[id] || null;
    var id2 = v ? v.id : null;
    if (id2 === current && !(opts && opts.awal)) return;
    var dariBelum = !current;
    current = id2;

    root.classList.toggle("belum", !v);
    root.style.setProperty("--tint", v ? v.tint : "#E8E6E0");
    root.style.setProperty("--aksen", v ? v.aksen : "#3F403D");
    [["--penuh", "penuh"], ["--angka", "angka"], ["--kuat", "kuat"], ["--kabut", "kabut"]].forEach(function (w) {
      if (v && v[w[1]]) root.style.setProperty(w[0], v[w[1]]); else root.style.removeProperty(w[0]);
    });
    if (v) {
      gerak.classList.toggle("is-rollon", v.tipe === "rollon");
      tukarBotol();
    }

    var t = isi(v);
    document.querySelectorAll("[data-isi]").forEach(function (n) { n.textContent = t[n.getAttribute("data-isi")]; });
    if (v) document.querySelectorAll(".botol-inline").forEach(function (im) {
      var k = im.getAttribute("data-botol");
      im.src = k === "buka" && URAI[v.id] ? "img/urai/" + v.id + "-utuh.webp" : botol(v, k, 500);
      im.alt = alt(v, k);
    });
    bangunUrai(v);
    terapkanPakai();

    /* Aturan klaim (KONTEN.md): 48 jam untuk semua varian; tidak bernoda dan tidak lengket hanya roll on */
    var badges = document.getElementById("badges");
    badges.textContent = "";
    (!v ? [] : v.tipe === "rollon" ? ["Tidak bernoda di baju", "Tidak lengket"] : ["Cepat kering", "Bantu cerahkan ketiak"])
      .forEach(function (b) { badges.appendChild(el("li", { text: b })); });
    document.querySelectorAll("[data-hanya]").forEach(function (n) { n.hidden = !!v && !v[n.getAttribute("data-hanya")]; });
    document.querySelector(".bahan").classList.toggle("dua", !!v && !v.arbutin && !v.cpc);
    document.querySelector(".bahan").classList.toggle("is-rollon", !!v && v.tipe === "rollon");
    pasangBingkai(v);

    var langkah = document.getElementById("langkah");
    langkah.textContent = "";
    (!v ? ["Roll on: oles ke ketiak bersih dan kering, tunggu kering sebelum berpakaian.",
      "Spray: kocok, lalu semprot ke ketiak bersih dan kering. Jangan ke wajah."]
      : v.tipe === "spray"
      ? ["Kocok dulu.", "Semprot ke ketiak bersih dan kering.", "Jangan ke wajah."]
      : ["Pastikan ketiak bersih dan kering.", "Oleskan.", "Tunggu kering sebelum berpakaian."])
      .forEach(function (s) { langkah.appendChild(el("li", { text: s })); });

    var persona = document.getElementById("persona");
    persona.textContent = "";
    PERSONA.filter(function (p) { return !v || p.varian.indexOf(v.id) !== -1; })
      .forEach(function (p) { persona.appendChild(el("li", { text: p.nama })); });

    var lain = document.getElementById("lain");
    lain.textContent = "";
    VARIAN.forEach(function (o) {
      if (v && o.id === v.id) return;
      lain.appendChild(el("button", { type: "button", "data-ganti": o.id, "aria-label": "Ganti ke " + o.nama }, [
        el("img", { src: botol(o, "tutup", 500), alt: "", width: "26", height: "52" }),
        el("span", { text: o.nama })
      ]));
    });

    tiles.forEach(function (tile) {
      var on = !!v && tile.getAttribute("data-pilih") === v.id;
      tile.setAttribute("aria-checked", String(on));
      tile.classList.toggle("is-dibawa", on);
    });
    gantiMenu.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-checked", String(!!v && b.getAttribute("data-ganti") === v.id)); });

    if (v && !(opts && opts.awal)) {
      try {
        var url = new URL(window.location.href);
        url.searchParams.set("varian", v.id);
        history.replaceState(null, "", url);
      } catch (e) { /* abaikan */ }
    }

    renderBeli();
    if (dariBelum && v && window.ScrollTrigger && !diam && !beli.open) window.ScrollTrigger.refresh();
    if (hitungUlang) hitungUlang();
  }

  document.addEventListener("click", function (e) {
    var g = e.target.closest("[data-ganti]");
    if (g) { setVarian(g.getAttribute("data-ganti")); tutupMenu(); return; }
    var p = e.target.closest("[data-pilih]");
    if (p) {
      setVarian(p.getAttribute("data-pilih"));
      /* Botol terbang ke bab pertama: scroll halus, gerak botol mengikuti scroll */
      var hook = document.getElementById("hook");
      var top = hook.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top, behavior: diam ? "auto" : "smooth" });
    }
  });

  /* ---------- Video latar pembuka ---------- */
  /* Gerak dikurangi: tidak diputar, cukup posternya. Selain itu diputar hanya saat terlihat. */
  var videoTerlihat = true;
  function play(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  function putarLatar(m) {
    var sumber = m || REEL[window.innerWidth <= 760 || window.innerHeight > window.innerWidth ? "tegak" : "lebar"];
    if (video.getAttribute("src") === sumber.video) return;
    latar.style.backgroundImage = "url(" + sumber.poster + ")";
    video.poster = sumber.poster;
    if (reduceMotion) return;
    video.src = sumber.video;
    if (videoTerlihat) play(video);
  }
  putarLatar(null);
  if (!reduceMotion && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      videoTerlihat = entries[0].isIntersecting;
      if (videoTerlihat) play(video); else video.pause();
    }, { threshold: 0.05 }).observe(latar);
  }

  /* Varian awal: dari ?varian=, kalau tidak ada Max Fresh. Link per varian langsung masuk ke ceritanya. */
  var awal = null;
  try { awal = new URL(window.location.href).searchParams.get("varian"); } catch (e) { /* abaikan */ }
  var langsung = !!byId[awal];
  setVarian(langsung ? awal : null, { awal: true });
  if (langsung) {
    window.addEventListener("load", function () {
      window.scrollTo(0, document.getElementById("hook").offsetTop);
    });
  }

  /* ---------- Ditahan di grid sampai memilih ---------- */
  /* Halaman memang berakhir di grid (bab cerita disembunyikan). Kalau pengunjung terus mencoba scroll,
     tampilkan pesan dan botol-botolnya bergoyang sedikit. */
  var tahanTimer = null;
  function colek() {
    if (current) return;
    root.classList.remove("tahan");
    void root.offsetWidth;
    root.classList.add("tahan");
    clearTimeout(tahanTimer);
    tahanTimer = setTimeout(function () { root.classList.remove("tahan"); }, 2200);
  }
  function diUjung() { return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4; }
  window.addEventListener("wheel", function (e) { if (e.deltaY > 0 && diUjung()) colek(); }, { passive: true });
  var sentuhY = null;
  window.addEventListener("touchstart", function (e) { sentuhY = e.touches[0].clientY; }, { passive: true });
  window.addEventListener("touchmove", function (e) {
    if (sentuhY !== null && sentuhY - e.touches[0].clientY > 30 && diUjung()) { colek(); sentuhY = null; }
  }, { passive: true });
  window.addEventListener("keydown", function (e) {
    if (["ArrowDown", "PageDown", " ", "End"].indexOf(e.key) !== -1 && diUjung()) colek();
  });
  /* Pill ganti varian muncul setelah keluar dari hero */
  var pilih = document.getElementById("pilih");
  function onScroll() { ganti.classList.toggle("is-on", window.scrollY > pilih.offsetHeight * 0.5); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (diam) return;

  /* ---------- Gerak botol ---------- */
  var gsap = window.gsap, ST = window.ScrollTrigger;
  gsap.registerPlugin(ST);

  /* Pose botol per bab: titik tengah (fraksi layar), skala, putaran. HP: botol di sepertiga atas. */
  var POSE = {
    lebar: {
      hook: [0.70, 0.55, 1.05, 0], formula: [0.5, 0.63, 0.92, -6], manfaat: [0.5, 0.47, 1.12, 6],
      wangi: [0.74, 0.66, 1.95, -14], pakai: [0.28, 0.53, 0.74, 0], cocok: [0.42, 0.62, 0.72, 4]
    },
    hp: {
      hook: [0.5, 0, 0.82, 0], formula: [0.5, 0, 0.9, -6], manfaat: [0.7, 0, 0.95, 6],
      wangi: [0.6, 0, 1.95, -12], pakai: [0.5, 0, 0.5, 0], cocok: [0.75, 0, 0.85, 3]
    }
  };
  /* Kotak botol di CSS digambar 2x lebih besar (--besar) supaya tetap tajam saat di-zoom di bab wangi */
  var BESAR = 2;
  function hp() { return window.innerWidth <= 760; }
  function kotak() { return { w: gerak.offsetWidth, h: gerak.offsetHeight }; }

  function pose(nama) {
    return function () {
      var k = kotak(), W = window.innerWidth, H = window.innerHeight;
      if (nama === "hero") {
        /* Tepat di atas tile varian terpilih. Panggung hero menempel di layar, jadi posisinya dihitung dari
           offset di dalam panggung (tidak terpengaruh animasi pembuka yang sedang berjalan). */
        var tile = grid.querySelector(".tile.is-dibawa .tile-box");
        if (!tile) {
          /* Belum memilih: tidak ada botol yang turun */
          var pr = document.querySelector(".pilih-panel");
          var px = 0, py = 0, m = pr;
          while (m && m !== stage) { px += m.offsetLeft; py += m.offsetTop; m = m.offsetParent; }
          px += stage.getBoundingClientRect().left;
          return { x: px + pr.offsetWidth / 2 - k.w / 2, y: py + pr.offsetHeight / 2 - k.h / 2, scale: 0.5, rotation: 0, autoAlpha: 0 };
        }
        var ox = 0, oy = 0, n = tile;
        while (n && n !== stage) { ox += n.offsetLeft; oy += n.offsetTop; n = n.offsetParent; }
        ox += stage.getBoundingClientRect().left;
        var s = tile.offsetHeight / k.h * BESAR;
        return { x: ox + tile.offsetWidth / 2 - k.w / 2, y: oy + tile.offsetHeight / 2 - k.h / 2, scale: s, rotation: 0, autoAlpha: 1 };
      }
      if (nama === "keluar") {
        var akhir = POSE[hp() ? "hp" : "lebar"].cocok;
        return { x: akhir[0] * W - k.w / 2, y: H * 1.05, scale: 0.6, rotation: 12, autoAlpha: 0 };
      }
      var p = POSE[hp() ? "hp" : "lebar"][nama];
      /* HP: botol di bawah header, isi kotak setinggi --bh */
      var cy = hp() ? document.querySelector(".site-header").offsetHeight + k.h / BESAR / 2 + H * 0.01 : p[1] * H;
      if (hp() && nama === "wangi") cy = H * (gerak.classList.contains("is-rollon") ? 0.76 : 0.88); /* HP: teks di atas, botol besar terpotong tepi bawah */
      var cx = p[0] * W, skala = p[2];
      if (!hp() && nama === "formula" && H < 760) { skala = 0.76; cy = H * 0.67; } /* laptop pendek: jangan menimpa judul */
      if (!hp() && nama === "cocok") {
        /* Tepat di antara bingkai video dan teks, berapa pun lebar layarnya */
        var bk = document.querySelector(".bingkai"), tx = document.querySelector("#cocok .isi");
        if (tx.offsetWidth) cx = (bk.offsetLeft + bk.offsetWidth + tx.offsetLeft) / 2;
      }
      return { x: cx - k.w / 2, y: cy - k.h / 2, scale: skala, rotation: p[3], autoAlpha: 1 };
    };
  }
  var urutan = [["hero", null], ["hook", "hook"], ["formula", "formula"], ["manfaat", "manfaat"],
    ["wangi", "wangi"], ["pakai", "pakai"], ["cocok", "cocok"], ["keluar", "faq"]];
  var KUNCI = ["x", "y", "scale", "rotation", "autoAlpha"];
  var stage = document.querySelector(".pilih-stage");
  var seg = [], poseAwal = null, sekarang = null, introAkhir = 0;

  /* Tiap perpindahan terjadi saat bab berikutnya masuk layar: dari atas bab di bawah layar sampai atas bab di atas layar */
  function hitung() {
    var H = window.innerHeight;
    var poses = urutan.map(function (u) { return pose(u[0])(); });
    seg = urutan.slice(1).map(function (u, i) {
      var top = document.getElementById(u[1]).offsetTop;
      return { a: top - H, b: top, dari: poses[i], ke: poses[i + 1] };
    });
    poseAwal = poses[0];
    introAkhir = H * 0.8;
  }
  /* Ganti varian: botol meluncur ke pose baru. Ukuran layar berubah: langsung lompat. */
  hitungUlang = hitung;

  function halus(t) { return -(Math.cos(Math.PI * t) - 1) / 2; } /* sine in-out: mulai dan berhenti pelan */
  function poseDi(y) {
    if (y <= seg[0].a) return poseAwal;
    var redup = hp() ? 0.7 : 0; /* HP: botol meredup sebentar saat bab berganti, supaya tidak menimpa teks yang lewat */
    for (var i = 0; i < seg.length; i++) {
      var s = seg[i];
      if (y < s.a) return s.dari;
      if (y <= s.b) {
        var t = halus((y - s.a) / (s.b - s.a)), o = {};
        KUNCI.forEach(function (k) { o[k] = s.dari[k] + (s.ke[k] - s.dari[k]) * t; });
        if (i > 0 && i < seg.length - 1) o.autoAlpha *= 1 - redup * Math.sin(Math.PI * t);
        return o;
      }
    }
    return seg[seg.length - 1].ke;
  }

  hitung();
  gsap.set(gerak, { transformOrigin: "50% 50%", force3D: true });
  gerak.style.visibility = "visible";

  /* Botol mengejar pose targetnya tiap frame dengan sedikit jeda: terasa melayang, tidak patah-patah mengikuti roda mouse */
  gsap.ticker.add(function (time, dt) {
    var y = window.scrollY;
    var tgt = poseDi(y);
    /* Selama video pembuka, botol masih bagian dari grid; botol panggung baru muncul setelah grid tampil penuh */
    var lepas = !!current && y >= introAkhir;
    root.classList.toggle("botol-lepas", lepas);
    if (!sekarang || !lepas) sekarang = Object.assign({}, tgt);
    else {
      var f = 1 - Math.pow(1 - 0.085, dt / 16.67);
      KUNCI.forEach(function (k) { sekarang[k] += (tgt[k] - sekarang[k]) * f; });
    }
    gsap.set(gerak, Object.assign({}, sekarang, { scale: sekarang.scale / BESAR }, lepas ? null : { autoAlpha: 0 }));
  });
  ST.addEventListener("refresh", function () { hitung(); sekarang = null; });

  /* Pembuka: video penuh layar mengecil dan meredup jadi latar, judul pergi, botol naik satu per satu.
     Semua pakai fromTo dan tanpa invalidateOnRefresh, supaya nilai awal tidak terekam ulang saat refresh. */
  gsap.timeline({
    defaults: { ease: "power2.out" },
    scrollTrigger: { trigger: "#pilih", start: "top top", end: function () { return "+=" + introAkhir; }, scrub: 1 }
  })
    .fromTo(".latar", { clipPath: "inset(0% 0% 0% 0% round 0px)" }, { clipPath: "inset(3% 2% 3% 2% round 32px)", ease: "none", duration: 1 }, 0)
    .fromTo(".latar-redup", { opacity: 0.55 }, { opacity: 1, ease: "none", duration: 1 }, 0)
    .fromTo(".intro", { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -80, duration: 0.4 }, 0)
    .fromTo(".copy-in", { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.45 }, 0.35)
    .fromTo(".pilih-panel", { autoAlpha: 0, y: 80 }, { autoAlpha: 1, y: 0, duration: 0.45 }, 0.3)
    .fromTo(".tile", { autoAlpha: 0, y: 120 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.06 }, 0.4);

  /* Botol terpilih berangkat: panel, judul, dan video memudar ke warna varian */
  gsap.timeline({
    defaults: { ease: "none" },
    /* Dipicu dari bawah hero (= atas bab hook), karena bab hook disembunyikan selama belum memilih */
    scrollTrigger: { trigger: "#pilih", start: "bottom bottom", end: "bottom 35%", scrub: 0.6, invalidateOnRefresh: true }
  })
    .to(".pilih-copy, .pilih-kanan", { autoAlpha: 0, y: -40 }, 0)
    .to(".latar", { autoAlpha: 0, duration: 0.6 }, 0);

  /* Cara pakai: tutup terbuka selama bab ini di layar */
  ST.create({
    trigger: "#pakai", start: "top 45%", end: "bottom 55%",
    onToggle: function (self) { diPakai = self.isActive; terapkanPakai(); }
  });
  /* Saat bab cara pakai menempel, botol terurai pelan mengikuti scroll */
  ST.create({
    trigger: "#pakai", start: "top top", end: "+=55%", scrub: 0.6,
    onUpdate: function (self) {
      var t = self.progress;
      uraiBox.style.setProperty("--p", (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2).toFixed(4));
    }
  });

  /* Isi tiap bab muncul saat babnya menempel */
  gsap.utils.toArray(".bab").forEach(function (bab) {
    var anak = bab.querySelectorAll(".isi > *:not(.botol-inline), .bahan li, .raksasa > span:not(.sr), .bingkai");
    gsap.from(anak, {
      y: 36, autoAlpha: 0, duration: 0.7, ease: "power3.out", stagger: 0.08,
      scrollTrigger: { trigger: bab, start: "top 35%", toggleActions: "play none none reverse" }
    });
  });

  /* Kabut wangi melayang pelan mengikuti scroll */
  gsap.utils.toArray(".kabut").forEach(function (k, j) {
    gsap.fromTo(k, { y: 80 * (j + 1) }, {
      y: -60 * (j + 1), ease: "none",
      scrollTrigger: { trigger: "#wangi", start: "top bottom", end: "bottom top", scrub: true }
    });
  });

  window.addEventListener("load", function () { ST.refresh(); });
})();
