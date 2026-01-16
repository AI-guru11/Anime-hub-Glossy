/* =========================================
   Anime Hub — PWA (Module 1 + Micro-Module)
   Micro-Module: Visual Precision Pack
   - Per-world accent + world thumbnails
   - Product thumbnails + details route
   - Product page: #/product/<id> (360 placeholder ready)
   - Module 3: World images (when provided)
========================================= */


/* =========================================
   Module 5 — Maintenance & Clarity Pack
   Style: Bilingual comments (EN + AR)

   Table of Contents
   1) Data Models: WORLDS, PRODUCTS, TYPES
   2) State & Storage (localStorage)
   3) DOM Selectors (el)
   4) Helpers (escapeHTML, filters, KPIs)
   5) UI Components (Toast, Modal, Bottom Sheet, Viewer)
   6) Renderers (Hub / World / Product / Cart)
   7) Event Binding (Hub, Products, Chips, Nav, Search)
   8) Router & Boot (hash routing + Service Worker)
========================================= */

const APP = (() => {
  /* =========================================================
     Module 6 — Maintainability Upgrade (No Behavior Change)
     ترقية قابلية الصيانة (بدون تغيير سلوك)

     - Fast lookups via Maps (O(1)) بدلًا من find() المتكرر
     - DOM helpers ($ / $$) لتقليل التكرار
     - Centralized getters (getWorld / getProduct)
     - Light event delegation لتقليل bind داخل كل render
  ========================================================= */

  // Define the available worlds. Each world includes an optional image property
  // pointing to a WebP asset under assets/worlds. If the image property is
  // present, the UI will render it as the thumbnail for that world. Worlds
  // without an image fall back to the default glossy gradient placeholder.
  // =========================================================
// 1) Data Models (WORLDS / PRODUCTS / TYPES)
// نماذج البيانات (العوالم / المنتجات / التصنيفات)
// =========================================================
const WORLDS = [

    { id: "naruto", name: "Naruto / Naruto Shippuden", short: "Naruto", accent: "#fb923c", subtitle: "طاقة شينوبي، مجموعات، وإصدارات محدودة.", image: "assets/worlds/naruto.webp" },
    { id: "onepiece", name: "One Piece", short: "One Piece", accent: "#60a5fa", subtitle: "روح المغامرة والكنوز — Drops فاخرة.", image: "assets/worlds/onepiece.webp" },
    { id: "demonslayer", name: "Demon Slayer (Kimetsu no Yaiba)", short: "Demon Slayer", accent: "#34d399", subtitle: "Minimal patterns وقطع فنية بلمسة سينمائية.", image: "assets/worlds/demonslayer.webp" },
    { id: "mha", name: "My Hero Academia", short: "MHA", accent: "#a78bfa", subtitle: "Hero UI — سلاسة، ألوان نظيفة، وMerch عصري." },
    { id: "aot", name: "Attack on Titan", short: "AOT", accent: "#f59e0b", subtitle: "طابع تكتيكي—Premium décor ومشاهد 3D." },
    { id: "jjk", name: "Jujutsu Kaisen", short: "JJK", accent: "#c084fc", subtitle: "Cursed energy minimal — LED + Coins + Figures." }
  ];

  const PRODUCTS = [
    // Naruto (5)
    { id:"nar-fig-hero", world:"naruto", type:"figure", tier:"mid", name:"Figure — Hero Pose", tags:["360","top"], price:149 },
    { id:"nar-blind", world:"naruto", type:"blindbox", tier:"entry", name:"Blind Box — Mini Figure", tags:["entry"], price:69 },
    { id:"nar-tee", world:"naruto", type:"apparel", tier:"mid", name:"T-Shirt — Minimal Emblem", tags:["mid"], price:129 },
    { id:"nar-shadow", world:"naruto", type:"shadowbox", tier:"premium", name:"3D Shadow Box — Icon Scene", tags:["premium"], price:279 },
    { id:"nar-coin", world:"naruto", type:"coin", tier:"premium", name:"Collector Coin Relic — Numbered Drop", tags:["premium","360"], price:199 },

    // One Piece (5)
    { id:"op-fig-lead", world:"onepiece", type:"figure", tier:"mid", name:"Figure — Crew Leader Edition", tags:["360","top"], price:169 },
    { id:"op-fig-sup", world:"onepiece", type:"figure", tier:"entry", name:"Figure — Supporting Character", tags:["360","entry"], price:119 },
    { id:"op-canvas", world:"onepiece", type:"wallart", tier:"mid", name:"Canvas Print — Minimal Map Theme", tags:["mid"], price:189 },
    { id:"op-box", world:"onepiece", type:"box", tier:"premium", name:"Artefact Box — Treasure Drop", tags:["premium"], price:349 },
    { id:"op-led", world:"onepiece", type:"led", tier:"premium", name:"Wall Glyph LED — Minimal Symbol", tags:["premium","360"], price:399 },

    // Demon Slayer (5)
    { id:"ds-fig", world:"demonslayer", type:"figure", tier:"mid", name:"Figure — Signature Outfit", tags:["360","top"], price:169 },
    { id:"ds-tee", world:"demonslayer", type:"apparel", tier:"entry", name:"T-Shirt — Minimal Pattern", tags:["entry"], price:119 },
    { id:"ds-frame", world:"demonslayer", type:"frame", tier:"premium", name:"Anime Memory Frame — Quote + Visual", tags:["premium"], price:219 },
    { id:"ds-scroll", world:"demonslayer", type:"scroll", tier:"premium", name:"Limited Lore Scroll — Numbered", tags:["premium"], price:179 },
    { id:"ds-pack", world:"demonslayer", type:"accessory", tier:"entry", name:"Accessory Pack — Pins + Stickers", tags:["entry"], price:59 },

    // MHA (5)
    { id:"mha-fig", world:"mha", type:"figure", tier:"mid", name:"Figure — Hero Suit", tags:["360","top"], price:159 },
    { id:"mha-mat", world:"mha", type:"desk", tier:"mid", name:"Desk Mat — Clean Graphic", tags:["mid"], price:119 },
    { id:"mha-hoodie", world:"mha", type:"apparel", tier:"premium", name:"Hoodie — Minimal Mark", tags:["premium"], price:249 },
    { id:"mha-card", world:"mha", type:"card", tier:"entry", name:"Identity Card — Member Tier", tags:["entry"], price:49 },
    { id:"mha-blind", world:"mha", type:"blindbox", tier:"entry", name:"Blind Box — Mini Collectibles", tags:["entry"], price:69 },

    // AOT (5)
    { id:"aot-fig", world:"aot", type:"figure", tier:"premium", name:"Figure — Tactical Gear", tags:["premium","360","top"], price:229 },
    { id:"aot-canvas", world:"aot", type:"wallart", tier:"mid", name:"Canvas Print — Minimal Wall Texture", tags:["mid"], price:189 },
    { id:"aot-shadow", world:"aot", type:"shadowbox", tier:"premium", name:"3D Shadow Box — Gate / Wall Diorama", tags:["premium"], price:299 },
    { id:"aot-journal", world:"aot", type:"journal", tier:"mid", name:"Collector Journal — Collection Tracker", tags:["mid"], price:99 },
    { id:"aot-key", world:"aot", type:"accessory", tier:"entry", name:"Metal Keychain / Badge — Minimal", tags:["entry"], price:39 },

    // JJK (5)
    { id:"jjk-fig", world:"jjk", type:"figure", tier:"mid", name:"Figure — Cursed Energy Style", tags:["360","top"], price:169 },
    { id:"jjk-tee", world:"jjk", type:"apparel", tier:"entry", name:"T-Shirt — Minimal Typography", tags:["entry"], price:119 },
    { id:"jjk-led", world:"jjk", type:"led", tier:"premium", name:"Wall Glyph LED — Neon Minimal", tags:["premium","360"], price:399 },
    { id:"jjk-coin", world:"jjk", type:"coin", tier:"premium", name:"Collector Coin Relic — Limited Drop", tags:["premium","360"], price:199 },
    { id:"jjk-box", world:"jjk", type:"box", tier:"premium", name:"Artefact Box — Cursed Drop", tags:["premium"], price:349 },
  ];

  // Module 4: Product thumbnails
  // Attach a local thumbnail path for each product. If you later replace any
  // image with a real photo/render, keep the same filename to preserve caching.
  PRODUCTS.forEach(p => {
    p.image = `assets/products/${p.id}.webp`;
  });

  // Module 6: Lookup maps for performance + clarity
  // خرائط بحث سريعة (Map) لتحسين الأداء وتسهيل القراءة
  const WORLD_BY_ID = new Map(WORLDS.map(w => [w.id, w]));
  const PRODUCT_BY_ID = new Map(PRODUCTS.map(p => [p.id, p]));

  /**
   * getWorld — Fetch world by id (EN)
   * getWorld — جلب العالم عبر المعرّف (AR)
   * @param {string} worldId
   * @returns {object|null}
   */
  function getWorld(worldId) {
    return WORLD_BY_ID.get(String(worldId || "")) || null;
  }

  /**
   * getProduct — Fetch product by id (EN)
   * getProduct — جلب المنتج عبر المعرّف (AR)
   * @param {string} productId
   * @returns {object|null}
   */
  function getProduct(productId) {
    return PRODUCT_BY_ID.get(String(productId || "")) || null;
  }

  const TYPES = [
    { id:"all", label:"All" },
    { id:"figure", label:"Figures" },
    { id:"apparel", label:"Apparel" },
    { id:"accessory", label:"Accessories" },
    { id:"collectibles", label:"Collectibles" },
    { id:"wall", label:"Wall Art" },
    { id:"desk", label:"Desk & Setup" }
  ];

  // =========================================================
// 2) State (Runtime) + Persisted Storage
// الحالة (وقت التشغيل) + التخزين المحلي
// =========================================================
const state = {

    // UI
    search: "",
    activeType: "all",
    activeSheetWorldId: null,
    lastFocus: null,
    lastNonProductHash: "#/hub",

    // Data
    cart: {
      items: [] // [{ id, qty }]
    },
    saved: {
      favorites: [] // product ids
    }
  };

  // =========================================================
  // Module 6: DOM helpers ($ / $$)
  // أدوات مختصرة للـ DOM لتقليل التكرار
  // =========================================================
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  // =========================================================
// 3) DOM Handles (Selectors)
// مراجع عناصر DOM (Selectors)
// =========================================================
const el = {

    viewRoot: () => document.getElementById("viewRoot"),
    searchInput: () => document.getElementById("searchInput"),
    cartCount: () => document.getElementById("cartCount"),

    sheet: () => document.getElementById("worldSheet"),
    sheetBackdrop: () => document.getElementById("sheetBackdrop"),
    sheetCloseBtn: () => document.getElementById("sheetCloseBtn"),
    sheetTitle: () => document.getElementById("sheetTitle"),
    sheetSubtitle: () => document.getElementById("sheetSubtitle"),
    sheetPill: () => document.getElementById("sheetPill"),
    sheetMiniGrid: () => document.getElementById("sheetMiniGrid"),
    sheetEnterBtn: () => document.getElementById("sheetEnterBtn"),
    sheet360Btn: () => document.getElementById("sheet360Btn"),

    modal: () => document.getElementById("modal"),
    modalBackdrop: () => document.getElementById("modalBackdrop"),
    modalCloseBtn: () => document.getElementById("modalCloseBtn"),
    modalTitle: () => document.getElementById("modalTitle"),
    modalContent: () => document.getElementById("modalContent"),
  };

  // =========================================================
// 4) Helpers
// أدوات مساعدة
// =========================================================
const escapeHTML = (s) =>
 (s ?? "").toString()
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");

  const byWorld = (worldId) => PRODUCTS.filter(p => p.world === worldId);
  const hasTag = (p, tag) => (p.tags || []).includes(tag);


  const STORAGE_KEY = "animehub:v2";

  /**
   * Safe JSON parse with fallback / تحليل JSON بأمان مع قيمة افتراضية.
   */
  function safeJSONParse(raw, fallback) {
    try { return JSON.parse(raw); } catch { return fallback; }
  }

  /**
   * Load persisted state from localStorage / تحميل الحالة المحفوظة من localStorage.
   */
  function loadPersisted() {
    const raw = localStorage.getItem(STORAGE_KEY);
    const data = raw ? safeJSONParse(raw, null) : null;
    if (!data) return;

    // cart
    if (data.cart?.items && Array.isArray(data.cart.items)) {
      state.cart.items = data.cart.items
        .filter(x => x && typeof x.id === "string" && typeof x.qty === "number")
        .map(x => ({ id: x.id, qty: Math.max(1, Math.min(99, Math.floor(x.qty))) }));
    }

    // saved
    if (data.saved?.favorites && Array.isArray(data.saved.favorites)) {
      state.saved.favorites = data.saved.favorites
        .filter(id => typeof id === "string")
        .slice(0, 300);
    }
  }

  /**
   * Persist state to localStorage / حفظ الحالة في localStorage.
   */
  function persist() {
    const payload = {
      cart: state.cart,
      saved: state.saved,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }

  /**
   * Compute total quantity in cart / حساب مجموع الكميات في السلة.
   */
  function cartQtyTotal() {
    return state.cart.items.reduce((sum, it) => sum + (it.qty || 0), 0);
  }

  /**
   * Update cart badge UI / تحديث شارة السلة في الواجهة.
   */
  function updateCartBadge() {
    const n = cartQtyTotal();
    const badge = el.cartCount();
    if (!badge) return;
    badge.textContent = String(n);
    badge.toggleAttribute("data-empty", n === 0);
  }

  // Toasts (small + non-intrusive)
  /**
   * Show a short toast message / عرض إشعار قصير (Toast).
   */
  function toast(message) {
    const host = document.getElementById("toastHost");
    if (!host) return;

    const t = document.createElement("div");
    t.className = "toast";
    t.innerHTML = `<div class="toast__body">${escapeHTML(message)}</div>`;
    host.appendChild(t);

    requestAnimationFrame(() => t.classList.add("is-on"));

    const close = () => {
      t.classList.remove("is-on");
      setTimeout(() => t.remove(), 180);
    };
    setTimeout(close, 2100);
    t.addEventListener("click", close);
  }

  /**
   * Set global accent CSS variable / ضبط لون الـ accent العام عبر CSS variable.
   */
  function setAccent(color) {
    document.documentElement.style.setProperty("--accent", color);
  }

  /**
   * Lock/unlock body scrolling / قفل/فتح تمرير الصفحة عند فتح Sheet/Modal.
   */
  function lockBody(lock) {
    document.body.classList.toggle("lock", !!lock);
  }

  /**
   * Normalize product type into filter categories / توحيد نوع المنتج لفلاتر التصنيف.
   */
  function normalizeType(p) {
    if (p.type === "wallart") return "wall";
    if (p.type === "desk") return "desk";
    if (["coin","led","box","shadowbox","scroll","frame","card","journal","blindbox"].includes(p.type)) return "collectibles";
    if (p.type === "accessory") return "accessory";
    if (p.type === "figure") return "figure";
    if (p.type === "apparel") return "apparel";
    return "all";
  }

  /**
   * Check if product passes active type filter / التحقق من تطابق المنتج مع الفلتر الحالي.
   */
  function passesTypeFilter(p) {
    if (state.activeType === "all") return true;
    return normalizeType(p) === state.activeType;
  }

  /**
   * Compute world KPI counts / حساب إحصاءات العالم (KPIs).
   */
  function worldStats(worldId) {
    const items = byWorld(worldId);
    const figures = items.filter(p => p.type === "figure").length;
    const apparel = items.filter(p => p.type === "apparel").length;
    const collectibles = items.filter(p => normalizeType(p) === "collectibles" || normalizeType(p) === "accessory").length;
    return { figures, apparel, collectibles };
  }

  /**
   * Build accessible label for product thumbnail / إنشاء وصف مناسب لإتاحة صورة المنتج.
   */
  function productThumbLabel(p) {
    const w = getWorld(p.world);
    const short = w?.short || p.world;
    const t = p.type.toUpperCase();
    return `${short} • ${t}`;
  }

  /**
   * Render product card HTML / توليد HTML لكرت المنتج.
   */
  function productCard(p, opts = {}) {
    const w = getWorld(p.world);
    const compact = !!opts.compact;
    const badge = hasTag(p, "360")
      ? `<span class="tag tag--360">360</span>`
      : `<span class="tag">${escapeHTML(p.tier)}</span>`;
    const sub = `${w?.short || p.world} • ${p.type.toUpperCase()} • ${p.tier}`;
    const price = typeof p.price === "number" ? `${p.price} ر.س` : "—";

    return `
      <article class="pcard" style="--accent:${escapeHTML(w?.accent || "#7dd3fc")};" data-product-id="${escapeHTML(p.id)}">
        <div class="pcard__thumb" aria-label="${escapeHTML(productThumbLabel(p))}">
          ${p.image ? `<img class="pcard__img is-skel" src="${escapeHTML(p.image)}" alt="" loading="lazy" decoding="async" data-hero-id="prod-${escapeHTML(p.id)}" style="view-transition-name: prod-${escapeHTML(p.id)};" />` : ""}
        </div>

        <div class="pcard__top">
          <div>
            <h3 class="pcard__name">${escapeHTML(p.name)}</h3>
            <p class="pcard__sub">${escapeHTML(sub)} • <b>${escapeHTML(price)}</b></p>
          </div>
          ${badge}
        </div>

        <div class="pcard__actions">
          <button class="btn btn--ghost" type="button" data-action="quickview">
            ${hasTag(p,"360") ? "عرض 360" : "عرض سريع"}
          </button>
          <button class="btn btn--ghost" type="button" data-action="details">تفاصيل</button>
          ${compact ? "" : `<button class="btn btn--primary" type="button" data-action="add">إضافة</button>`}
        </div>
      </article>
    `;
  }

  /**
   * Render type filter chips / توليد شرائح الفلاتر.
   */
  function renderTypeChips() {
    return `
      <div class="chips" aria-label="التصفية حسب النوع">
        ${TYPES.map(t => `
          <button class="chip-btn"
                  type="button"
                  data-type="${escapeHTML(t.id)}"
                  aria-pressed="${t.id === state.activeType ? "true" : "false"}">
            ${escapeHTML(t.label)}
          </button>
        `).join("")}
      </div>
    `;
  }

  // =========================================================
// 6) Renderers (UI)
// دوال الرندرة (واجهة المستخدم)
// =========================================================
/**
 * Render Hub (home) route / رسم واجهة الرئيسية.
 */
function renderHub()
 {
    const root = el.viewRoot();

    const q = state.search.trim().toLowerCase();

    const worldsHtml = WORLDS.map(w => {
      const st = worldStats(w.id);
      return `
        <article class="wcard" style="--accent:${escapeHTML(w.accent)};" role="button" tabindex="0"
          data-world-id="${escapeHTML(w.id)}"
          aria-label="فتح معاينة عالم ${escapeHTML(w.short)}">
          <div class="wcard__accent" aria-hidden="true"></div>
          <div class="wcard__thumb" aria-hidden="true">
            ${w.image ? `<img src="${escapeHTML(w.image)}" alt="${escapeHTML(w.name)}" loading="lazy" decoding="async" />` : ``}
          </div>

          <div class="wcard__top">
            <div>
              <h3 class="wcard__title">${escapeHTML(w.name)}</h3>
              <p class="wcard__meta">${escapeHTML(w.subtitle)}</p>
            </div>
            <span class="chip chip--accent">Preview</span>
          </div>

          <div class="kpi" aria-label="إحصاءات العالم">
            <span>Figures: <b>${st.figures}</b></span>
            <span>Apparel: <b>${st.apparel}</b></span>
            <span>Collectibles: <b>${st.collectibles}</b></span>
          </div>
        </article>
      `;
    }).join("");

    const spotlight = PRODUCTS
      .filter(p => hasTag(p,"360"))
      .filter(p => passesTypeFilter(p))
      .filter(p => !q || p.name.toLowerCase().includes(q))
      .slice(0, 12);

    const premium = PRODUCTS
      .filter(p => p.tier === "premium")
      .filter(p => passesTypeFilter(p))
      .filter(p => !q || p.name.toLowerCase().includes(q))
      .slice(0, 12);

    const entry = PRODUCTS
      .filter(p => p.tier === "entry")
      .filter(p => passesTypeFilter(p))
      .filter(p => !q || p.name.toLowerCase().includes(q))
      .slice(0, 12);

    const featured = PRODUCTS
      .filter(p => (hasTag(p,"top") || p.tier === "premium"))
      .filter(p => passesTypeFilter(p))
      .filter(p => !q || p.name.toLowerCase().includes(q))
      .slice(0, 8);

    root.innerHTML = `
      <div class="container">
        <section class="hero" aria-label="مقدمة">
          <div class="hero__kicker"><span class="hero__dot"></span> Minimal • Worlds • 360</div>
          <h1 class="hero__title">Anime Hub</h1>
          <p class="hero__desc">
            متجر أنمي بتجربة PWA عصرية: عوالم مخصصة، منتجات منتقاة، ولمسة 360 للقطع المميزة.
            اكتشف مجسمات، إكسسوارات، وتيشيرتات بتصفّح سلس.
          </p>
          <div class="hero__actions">
            <a class="btn btn--primary" href="#/hub#worlds">استكشاف العوالم</a>
            <button class="btn btn--ghost" type="button" data-open-spotlight>مختارات 360</button>
            <button class="btn btn--ghost" type="button" data-open-premium>Premium Drops</button>
          </div>
        </section>

        <!-- Premium: Worlds carousel (drag to scroll) -->
        <section class="world-strip" aria-label="العوالم السريعة">
          <div class="world-strip__head">
            <h2 class="section__title">Worlds</h2>
            <a class="link" href="#/hub#worlds" aria-label="اذهب إلى قائمة العوالم">عرض الكل</a>
          </div>
          <div class="world-strip__scroller" id="worldStrip" role="list" aria-label="سحب للتصفح">
            ${WORLDS.map(w => `
              <button class="world-pill" type="button" role="listitem"
                      data-go-world="${escapeHTML(w.id)}"
                      style="--accent:${escapeHTML(w.accent)};">
                <span class="world-pill__img">
                  <img class="is-skel" src="${escapeHTML(w.image)}" alt="" loading="lazy" decoding="async" />
                </span>
                <span class="world-pill__name">${escapeHTML(w.short)}</span>
              </button>
            `).join("")}
          </div>
        </section>

        <section class="section" aria-label="التصفح حسب النوع">
          <div class="section__head">
            <h2 class="section__title">Shop by Type</h2>
            <p class="section__hint">فلترة سريعة بدون زحمة — Phone-first.</p>
          </div>
          ${renderTypeChips()}
        </section>

        <section class="section" id="worlds" aria-label="العوالم">
          <div class="section__head">
            <h2 class="section__title">Worlds</h2>
            <p class="section__hint">اضغط على أي عالم لفتح معاينة سريعة (Bottom Sheet).</p>
          </div>
          <div class="grid" id="worldGrid">${worldsHtml}</div>
        </section>

        <section class="section" aria-label="Featured">
          <div class="section__head">
            <h2 class="section__title">Featured</h2>
            <p class="section__hint">مختارات سريعة (Top/Premium).</p>
          </div>
          <div class="h-scroll" id="featuredRow">
            ${featured.map(p => productCard(p)).join("") || `<div class="muted">لا توجد نتائج.</div>`}
          </div>
        </section>

        <section class="section" aria-label="مختارات 360">
          <div class="section__head">
            <h2 class="section__title">360 Spotlight</h2>
            <p class="section__hint">وسم 360 جاهز — تفعيل الصور لاحقًا.</p>
          </div>
          <div class="h-scroll" id="spotlightRow">
            ${spotlight.map(p => productCard(p)).join("") || `<div class="muted">لا توجد نتائج.</div>`}
          </div>
        </section>

        <section class="section" aria-label="Premium Drops">
          <div class="section__head">
            <h2 class="section__title">Premium Drops</h2>
            <p class="section__hint">Boxes / Shadow / Coins / LED / Scrolls.</p>
          </div>
          <div class="h-scroll" id="premiumRow">
            ${premium.map(p => productCard(p)).join("") || `<div class="muted">لا توجد نتائج.</div>`}
          </div>
        </section>

        <section class="section" aria-label="Entry Add-ons">
          <div class="section__head">
            <h2 class="section__title">Entry Add-ons</h2>
            <p class="section__hint">إضافات خفيفة ترفع قيمة السلة.</p>
          </div>
          <div class="h-scroll" id="entryRow">
            ${entry.map(p => productCard(p, { compact:true })).join("") || `<div class="muted">لا توجد نتائج.</div>`}
          </div>
        </section>

        <div class="hr"></div>

        <section class="section" aria-label="ثقة">
          <div class="section__head">
            <h2 class="section__title">Trust</h2>
            <p class="section__hint">Placeholder — سنثبتها لاحقًا حسب سياسة متجرك.</p>
          </div>
          <p class="muted">شحن للسعودية والخليج • خيارات دفع متعددة • دعم منظم • تتبع للطلبات</p>
        </section>
      </div>
    `;

    bindHubEvents();
    bindTypeChips();
    bindProductEvents();
    setBottomNavActive("hub");
  }

  /**
   * Render a world page / رسم صفحة عالم محدد.
   */
  function renderWorld(worldId) {
    const w = getWorld(worldId);
    if (!w) { location.hash = "#/hub"; return; }

    setAccent(w.accent);

    const items = byWorld(worldId);
    const figures = items.filter(p => p.type === "figure");
    const premium = items.filter(p => p.tier === "premium");
    const entry = items.filter(p => p.tier === "entry");

    el.viewRoot().innerHTML = `
      <div class="container">
        <section class="hero" aria-label="عالم ${escapeHTML(w.short)}">
          <div class="hero__kicker"><span class="hero__dot"></span> World</div>
          <h1 class="hero__title">${escapeHTML(w.name)}</h1>
          <p class="hero__desc">${escapeHTML(w.subtitle)}</p>
          <div class="hero__actions">
            <a class="btn btn--ghost" href="#/hub">رجوع إلى Anime Hub</a>
            <button class="btn btn--primary" type="button" data-open-world-sheet="${escapeHTML(w.id)}">معاينة سريعة</button>
          </div>
        </section>

        <section class="section" aria-label="Figures">
          <div class="section__head">
            <h2 class="section__title">Figures</h2>
            <p class="section__hint">منتجات مناسبة لعرض 360.</p>
          </div>
          <div class="h-scroll">
            ${figures.map(p => productCard(p)).join("")}
          </div>
        </section>

        <section class="section" aria-label="Premium">
          <div class="section__head">
            <h2 class="section__title">Premium</h2>
            <p class="section__hint">Boxes / Coins / LED / Shadow / Scroll / Frame.</p>
          </div>
          <div class="h-scroll">
            ${premium.map(p => productCard(p)).join("")}
          </div>
        </section>

        <section class="section" aria-label="Entry">
          <div class="section__head">
            <h2 class="section__title">Entry Add-ons</h2>
            <p class="section__hint">خفيفة وسريعة لزيادة السلة.</p>
          </div>
          <div class="h-scroll">
            ${entry.map(p => productCard(p, { compact:true })).join("")}
          </div>
        </section>
      </div>
    `;

    document.querySelectorAll("[data-open-world-sheet]").forEach(btn => {
      btn.addEventListener("click", () => openWorldSheet(worldId, btn));
    });

    bindProductEvents();
    setBottomNavActive("worlds");
  }

  /**
   * Render product details route / رسم صفحة تفاصيل المنتج.
   */
  function renderProduct(productId) {
    const p = getProduct(productId);
    if (!p) { location.hash = "#/hub"; return; }

    const w = getWorld(p.world);
    setAccent(w?.accent || "#7dd3fc");

    const price = typeof p.price === "number" ? `${p.price} ر.س` : "—";
    const is360 = hasTag(p, "360");

    el.viewRoot().innerHTML = `
      <div class="container">
        <div class="product-page">
          <section class="product-hero" style="--accent:${escapeHTML(w?.accent || "#7dd3fc")};" aria-label="صفحة المنتج">
            <div class="product-hero__top">
              <div>
                <div class="pill">${escapeHTML(w?.short || p.world)} • ${escapeHTML(p.tier)}</div>
                <h1 class="product-hero__title">${escapeHTML(p.name)}</h1>
                <p class="product-hero__meta">
                  النوع: <b>${escapeHTML(p.type)}</b> •
                  ${is360 ? `وسم: <b>360</b> •` : ``}
                  السعر: <span class="product-price">${escapeHTML(price)}</span>
                </p>
              </div>
              <button class="icon-btn" type="button" data-action="back" aria-label="رجوع">↩︎</button>
            </div>

            <div class="product-actions" style="margin-top:12px;">
              <button class="btn btn--primary" type="button" data-action="add">إضافة للسلة</button>
              <button class="btn btn--ghost" type="button" data-action="quickview">عرض سريع</button>
              <a class="btn btn--ghost" href="#/world/${escapeHTML(p.world)}">إلى العالم</a>
            </div>
            ${p.image ? `
              <div class="product-hero__media" aria-label="صورة المنتج">
                <img class="product-hero__img is-skel" src="${escapeHTML(p.image)}" alt="" loading="eager" decoding="async" data-hero-id="prod-${escapeHTML(p.id)}" style="view-transition-name: prod-${escapeHTML(p.id)};" />
              </div>
            ` : ``}
          </section>

          <section class="viewer360 style="--accent:${escapeHTML(w?.accent || "#7dd3fc")};" aria-label="عارض المنتج">
            <div class="viewer360__frame" id="viewerHost"></div>
            <div class="viewer360__body">
              <p class="muted">${is360 ? "هذا المنتج يدعم 360 — اسحب للتدوير." : "Preview ثابت — هذا النوع لا يحتاج 360."}</p>
              <div class="hr"></div>
              <div class="row">
                <button class="btn btn--ghost" type="button" data-action="start360">${is360 ? "عرض 360 (ملء الشاشة)" : "فتح Preview (ملء الشاشة)"}</button>
                <button class="btn btn--ghost" type="button" data-action="save">${"حفظ"}</button>
              </div>
            </div>
          </section>

          <section class="hero" aria-label="تفاصيل مختصرة">
            <div class="hero__kicker"><span class="hero__dot"></span> Details</div>
            <h2 class="hero__title" style="font-size:18px;">ملخص سريع</h2>
            <p class="hero__desc">
              ${escapeHTML(w?.name || "")} • ${escapeHTML(p.type)} • ${escapeHTML(p.tier)}.
              يمكنك مشاركة الرابط مباشرة لأنه يعتمد على Route داخل الـ PWA.
            </p>
            <div class="hero__actions">
              <button class="btn btn--ghost" type="button" data-action="share">مشاركة (Placeholder)</button>
              <button class="btn btn--ghost" type="button" data-action="save">حفظ (Placeholder)</button>
            </div>
          </section>
        </div>
      </div>
    `;

    const root = el.viewRoot();

    // Premium: image skeleton + shared-element FLIP
    enhanceImages();
    requestAnimationFrame(() => runHeroFlip(productId));

    // Mount 360/preview viewer
    mountViewer360(root.querySelector('#viewerHost'), p);


    root.querySelector("[data-action='back']")?.addEventListener("click", () => {
      // Prefer last non-product hash to keep UX consistent
      location.hash = state.lastNonProductHash || "#/hub";
    });

    root.querySelector("[data-action='add']")?.addEventListener("click", () => addToCart(p.id));
    root.querySelector("[data-action='quickview']")?.addEventListener("click", () => openProductQuickView(p));
    root.querySelector("[data-action='share']")?.addEventListener("click", () => {
      openModal("Share (Placeholder)", `<p class="muted">سيتم إضافة مشاركة لاحقًا (Web Share API). الآن: انسخ الرابط من شريط العنوان.</p>`);
    });
    root.querySelector("[data-action='save']")?.addEventListener("click", () => {
      openModal("Save (Placeholder)", `<p class="muted">مفضلة Placeholder. سنبنيها لاحقًا باستخدام LocalStorage/IndexedDB.</p>`);
    });
    root.querySelector("[data-action='start360']")?.addEventListener("click", () => {
      openModal("360 (قريبًا)", `<p class="muted">في Module 2 سنضيف عارض 360 فعلي: frames + drag + preload + inertia.</p>`);
    });
    root.querySelector("[data-action='gallery']")?.addEventListener("click", () => {
      openModal("Gallery (قريبًا)", `<p class="muted">في Module 2 سنضيف معرض صور/فيديو لهذه الفئة.</p>`);
    });

    setBottomNavActive("hub");
  }


  /**
   * Render cart route / رسم صفحة السلة.
   */
  function renderCart() {
    setAccent("#7dd3fc");
    const root = el.viewRoot();

    const rows = state.cart.items
      .map(it => {
        const p = getProduct(it.id);
        if (!p) return null;
        const w = getWorld(p.world);
        const price = typeof p.price === "number" ? p.price : 0;
        const line = price * (it.qty || 0);
        return { p, w, qty: it.qty || 0, price, line };
      })
      .filter(Boolean);

    const subtotal = rows.reduce((s, r) => s + r.line, 0);

    root.innerHTML = `
      <div class="container">
        <section class="hero hero--compact" aria-label="السلة">
          <div class="hero__kicker"><span class="hero__dot"></span> Cart</div>
          <h1 class="hero__title">السلة</h1>
          <p class="hero__desc muted">مراجعة المنتجات وتعديل الكميات — تجربة Phone-first بدون زحمة.</p>
        </section>

        <section class="cart" aria-label="محتوى السلة">
          ${
            rows.length
              ? `<div class="cart__list">
                  ${rows.map(r => `
                    <article class="cart-item" style="--accent:${escapeHTML(r.w?.accent || "#7dd3fc")};" data-cart-pid="${escapeHTML(r.p.id)}">
                      <div class="cart-item__thumb" aria-hidden="true">
                        ${r.p.image ? `<img class="cart-item__img" src="${escapeHTML(r.p.image)}" alt="" loading="lazy" decoding="async" />` : ""}
                      </div>
                      <div class="cart-item__main">
                        <div class="cart-item__top">
                          <div>
                            <div class="cart-item__name">${escapeHTML(r.p.name)}</div>
                            <div class="cart-item__meta muted">${escapeHTML(r.w?.short || r.p.world)} • ${escapeHTML(r.p.type.toUpperCase())}</div>
                          </div>
                          <button class="icon-btn" type="button" data-cart-action="remove" aria-label="حذف">✕</button>
                        </div>

                        <div class="cart-item__bottom">
                          <div class="qty">
                            <button class="qty__btn" type="button" data-cart-action="dec" aria-label="تقليل">−</button>
                            <input class="qty__in" inputmode="numeric" pattern="[0-9]*" value="${r.qty}" data-cart-action="input" aria-label="الكمية" />
                            <button class="qty__btn" type="button" data-cart-action="inc" aria-label="زيادة">+</button>
                          </div>

                          <div class="cart-item__price">
                            <div class="muted">سعر</div>
                            <div><b>${escapeHTML(typeof r.p.price === "number" ? `${r.p.price} ر.س` : "—")}</b></div>
                          </div>

                          <div class="cart-item__line">
                            <div class="muted">الإجمالي</div>
                            <div><b>${escapeHTML(`${r.line} ر.س`)}</b></div>
                          </div>
                        </div>
                      </div>
                    </article>
                  `).join("")}
                </div>

                <div class="cart__summary">
                  <div class="cart__summaryRow">
                    <span class="muted">Subtotal</span>
                    <b>${escapeHTML(`${subtotal} ر.س`)}</b>
                  </div>
                  <div class="cart__summaryRow muted">
                    <span>الشحن/الضرائب</span>
                    <span>تُحسب لاحقًا</span>
                  </div>

                  <div class="hr"></div>

                  <div class="cart__actions">
                    <button class="btn btn--ghost" type="button" data-cart-action="clear">تفريغ السلة</button>
                    <button class="btn btn--primary" type="button" data-cart-action="checkout">إتمام الشراء (Placeholder)</button>
                  </div>
                </div>`
              : `<div class="empty">
                  <p class="muted">سلتك فارغة حاليًا.</p>
                  <a class="btn btn--primary" href="#/hub#spotlight">اكتشف مختارات 360</a>
                </div>`
          }
        </section>
      </div>
    `;

    bindCartEvents();
    setBottomNavActive("cart");
  }

  /**
   * Bind cart interactions / ربط أحداث السلة.
   */
  function bindCartEvents() {
    const root = el.viewRoot();

    // Bind cart item actions (inc, dec, remove)
    root.querySelectorAll("[data-cart-pid]").forEach(row => {
      const pid = row.getAttribute("data-cart-pid");
      const input = row.querySelector("[data-cart-action='input']");
      const setInput = (v) => { if (input) input.value = String(v); };

      row.querySelectorAll("[data-cart-action]").forEach(btn => {
        const act = btn.getAttribute("data-cart-action");
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();

          const current = state.cart.items.find(x => x.id === pid)?.qty || 1;

          if (act === "inc") {
            setCartQty(pid, current + 1);
            renderCart();
          }
          if (act === "dec") {
            setCartQty(pid, Math.max(0, current - 1));
            renderCart();
          }
          if (act === "remove") {
            removeFromCart(pid);
            renderCart();
          }
        });
      });

      input?.addEventListener("change", () => {
        const v = Math.max(0, Math.min(99, Number(input.value) || 0));
        setCartQty(pid, v);
        renderCart();
      });
    });

    // Bind cart summary actions (clear, checkout) - outside of cart items
    root.querySelectorAll(".cart__actions [data-cart-action]").forEach(btn => {
      const act = btn.getAttribute("data-cart-action");
      btn.addEventListener("click", (e) => {
        e.preventDefault();

        if (act === "clear") {
          clearCart();
          renderCart();
        }
        if (act === "checkout") {
          openModal("Checkout (Placeholder)", `
            <p class="muted">سنضيف بوابة دفع لاحقًا (مدفوعات + عنوان + شحن).</p>
            <div class="hr"></div>
            <p class="muted">حاليًا: هذا مكان مخصص لدمج الدفع وتوليد الطلب.</p>
          `);
        }
      });
    });
  }
/**
 * Pick 3 items for the world sheet preview / اختيار 3 عناصر لمعاينة الـ Bottom Sheet.
 */
function pickSheetItems(worldId) {
    const items = byWorld(worldId);

    const topFigure =
      items.find(p => p.type === "figure" && hasTag(p, "360")) ||
      items.find(p => p.type === "figure") ||
      items[0];

    const premium =
      items.find(p => p.tier === "premium" && (p.type === "coin" || p.type === "led" || p.type === "box" || p.type === "shadowbox")) ||
      items.find(p => p.tier === "premium") ||
      items[1];

    const entry =
      items.find(p => p.tier === "entry" && (p.type === "blindbox" || p.type === "accessory" || p.type === "card" || p.type === "journal")) ||
      items.find(p => p.tier === "entry") ||
      items[2];

    return [topFigure, premium, entry].filter(Boolean);
  }

  /**
   * Open world bottom sheet / فتح Bottom Sheet الخاص بالعالم.
   */
  function openWorldSheet(worldId, openerEl) {
    const w = getWorld(worldId);
    if (!w) return;

    state.lastFocus = openerEl || document.activeElement;
    state.activeSheetWorldId = worldId;

    setAccent(w.accent);

    el.sheetPill().textContent = "WORLD";
    el.sheetTitle().textContent = w.short;
    el.sheetSubtitle().textContent = w.subtitle;

    const items = pickSheetItems(worldId);
    el.sheetMiniGrid().innerHTML = items.map((p) => {
      const wt = getWorld(p.world);
      const accent = wt?.accent || "#7dd3fc";
      const t = hasTag(p, "360") ? `<span class="tag tag--360">360</span>` : `<span class="tag">${escapeHTML(p.tier)}</span>`;
      return `
        <div class="mini" style="--accent:${escapeHTML(accent)};" data-product-id="${escapeHTML(p.id)}">
          <div class="mini__k">
            <h4 class="mini__title">${escapeHTML(p.type.toUpperCase())}</h4>
            ${t}
          </div>
          <p class="mini__desc">${escapeHTML(p.name)}</p>
          <button class="mini__btn" type="button" data-mini-action="quickview">
            ${hasTag(p,"360") ? "عرض 360" : "عرض سريع"}
          </button>
          <button class="mini__btn" type="button" data-mini-action="details">تفاصيل المنتج</button>
        </div>
      `;
    }).join("");

    el.sheet().setAttribute("aria-hidden", "false");
    lockBody(true);

    el.sheetEnterBtn().onclick = () => {
      closeWorldSheet();
      location.hash = `#/world/${worldId}`;
    };

    el.sheet360Btn().onclick = () => {
      const picks = byWorld(worldId).filter(p => hasTag(p, "360"));
      openModal(`مختارات 360 — ${w.short}`, renderModalList(picks.length ? picks : items));
      setBottomNavActive("spotlight");
    };

    el.sheetMiniGrid().querySelectorAll("[data-mini-action]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const card = e.target.closest(".mini");
        const pid = card?.getAttribute("data-product-id");
        const p = getProduct(pid);
        const action = btn.getAttribute("data-mini-action");
        if (!p) return;

        if (action === "quickview") openProductQuickView(p);
        if (action === "details") {
          closeWorldSheet();
          location.hash = `#/product/${p.id}`;
        }
      });
    });

    setTimeout(() => el.sheetCloseBtn().focus(), 0);
  }

  /**
   * Close world bottom sheet / إغلاق Bottom Sheet.
   */
  function closeWorldSheet() {
    el.sheet().setAttribute("aria-hidden", "true");
    lockBody(false);

    const last = state.lastFocus;
    state.lastFocus = null;
    if (last && typeof last.focus === "function") last.focus();
  }

  /**
   * Bind sheet interactions & gestures / ربط أحداث الـ Sheet وإيماءات الإغلاق.
   */
  function bindSheetEvents() {
    el.sheetBackdrop().addEventListener("click", closeWorldSheet);
    el.sheetCloseBtn().addEventListener("click", closeWorldSheet);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (el.modal().getAttribute("aria-hidden") === "false") closeModal();
        else if (el.sheet().getAttribute("aria-hidden") === "false") closeWorldSheet();
      }
    });

    const panel = document.querySelector(".sheet__panel");
    let startY = null;

    panel.addEventListener("touchstart", (e) => {
      if (el.sheet().getAttribute("aria-hidden") === "true") return;
      startY = e.touches?.[0]?.clientY ?? null;
    }, { passive: true });

    panel.addEventListener("touchmove", (e) => {
      if (startY === null) return;
      const y = e.touches?.[0]?.clientY ?? null;
      if (y === null) return;
      const dy = y - startY;
      if (dy > 90) {
        startY = null;
        closeWorldSheet();
      }
    }, { passive: true });

    panel.addEventListener("touchend", () => { startY = null; }, { passive: true });
  }

  /**
   * Open modal dialog / فتح نافذة Modal.
   */
  function openModal(title, html) {
    el.modalTitle().textContent = title;
    el.modalContent().innerHTML = html;
    el.modal().setAttribute("aria-hidden", "false");
    lockBody(true);
    setTimeout(() => el.modalCloseBtn().focus(), 0);

    el.modalContent().querySelectorAll("[data-modal-pid]").forEach(btn => {
      btn.addEventListener("click", () => {
        const pid = btn.getAttribute("data-modal-pid");
        const prod = getProduct(pid);
        if (prod) openProductQuickView(prod);
      });
    });
  }


  // --- 360 Viewer (Module 2) ---
  const _frameCache = new Map(); // pid -> [dataUrl]

  /**
   * Generate placeholder 360 frames / توليد فريمات 360 (Placeholder).
   */
  function generateFramesForProduct(p) {
    const pid = p.id;
    if (_frameCache.has(pid)) return _frameCache.get(pid);

    const w = getWorld(p.world);
    const accent = w?.accent || "#7dd3fc";

    const frames = [];
    const count = hasTag(p, "360") ? 18 : 1;

    for (let i = 0; i < count; i++) {
      const c = document.createElement("canvas");
      c.width = 840;
      c.height = 560;
      const ctx = c.getContext("2d");

      // background gradient
      const g = ctx.createLinearGradient(0, 0, c.width, c.height);
      g.addColorStop(0, "rgba(255,255,255,0.06)");
      g.addColorStop(1, "rgba(0,0,0,0.55)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, c.width, c.height);

      // accent orb
      ctx.save();
      ctx.globalAlpha = 0.85;
      const cx = c.width * (0.22 + (i / Math.max(1, count - 1)) * 0.56);
      const cy = c.height * 0.42;
      const rg = ctx.createRadialGradient(cx, cy, 18, cx, cy, 260);
      rg.addColorStop(0, accent);
      rg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(cx, cy, 260, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // product plate
      ctx.save();
      ctx.fillStyle = "rgba(0,0,0,0.35)";
      ctx.strokeStyle = "rgba(255,255,255,0.10)";
      ctx.lineWidth = 2;
      const r = 26;
      const x = 42, y = 42, w2 = c.width - 84, h2 = c.height - 84;
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w2, y, x + w2, y + h2, r);
      ctx.arcTo(x + w2, y + h2, x, y + h2, r);
      ctx.arcTo(x, y + h2, x, y, r);
      ctx.arcTo(x, y, x + w2, y, r);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // text
      ctx.save();
      ctx.fillStyle = "rgba(255,255,255,0.92)";
      ctx.font = "bold 46px system-ui, -apple-system, Segoe UI, Arial";
      ctx.fillText(p.name, 78, 128);
      ctx.fillStyle = "rgba(255,255,255,0.65)";
      ctx.font = "28px system-ui, -apple-system, Segoe UI, Arial";
      ctx.fillText(`${w?.short || p.world} • ${p.type.toUpperCase()} • ${p.tier}`, 78, 170);
      ctx.fillStyle = "rgba(255,255,255,0.55)";
      ctx.font = "24px system-ui, -apple-system, Segoe UI, Arial";
      ctx.fillText(hasTag(p, "360") ? `360 frame ${i + 1}/${count}` : "static preview", 78, 214);
      ctx.restore();

      frames.push(c.toDataURL("image/png"));
    }

    _frameCache.set(pid, frames);
    return frames;
  }

  /**
   * Mount viewer into a target element / تركيب عارض 360 داخل عنصر محدد.
   */
  function mountViewer360(targetEl, p) {
    if (!targetEl) return;
    const frames = generateFramesForProduct(p);
    let idx = 0;

    targetEl.innerHTML = `
      <div class="viewer-stage" data-viewer-stage>
        <img class="viewer-stage__img" alt="${escapeHTML(p.name)}" draggable="false"/>
        <div class="viewer-stage__hud">
          ${hasTag(p, "360") ? '<span class="tag tag--360">360</span>' : '<span class="tag">PREVIEW</span>'}
          <span class="muted">اسحب لليسار/اليمين</span>
        </div>
      </div>
    `;

    const img = targetEl.querySelector(".viewer-stage__img");
    img.src = frames[0];

    let down = false;
    let lastX = 0;
    let acc = 0;

    const step = () => {
      if (!hasTag(p, "360")) return;
      const next = Math.round(acc / 18);
      if (next !== 0) {
        idx = (idx + next + frames.length) % frames.length;
        img.src = frames[idx];
        acc = 0;
      }
    };

    const onDown = (x) => { down = true; lastX = x; acc = 0; };
    const onMove = (x) => {
      if (!down) return;
      const dx = x - lastX;
      lastX = x;
      acc += dx;
      step();
    };
    const onUp = () => { down = false; acc = 0; };

    const stage = targetEl.querySelector("[data-viewer-stage]");
    stage.addEventListener("pointerdown", (e) => { stage.setPointerCapture(e.pointerId); onDown(e.clientX); }, { passive: true });
    stage.addEventListener("pointermove", (e) => onMove(e.clientX), { passive: true });
    stage.addEventListener("pointerup", onUp, { passive: true });
    stage.addEventListener("pointercancel", onUp, { passive: true });

    // Touch fallback (iOS safari)
    stage.addEventListener("touchstart", (e) => onDown(e.touches?.[0]?.clientX ?? 0), { passive: true });
    stage.addEventListener("touchmove", (e) => onMove(e.touches?.[0]?.clientX ?? 0), { passive: true });
    stage.addEventListener("touchend", onUp, { passive: true });
  }



  /**
   * Close modal dialog / إغلاق الـ Modal.
   */
  function closeModal() {
    el.modal().setAttribute("aria-hidden", "true");
    lockBody(false);
  }

  /**
   * Bind modal close events / ربط أحداث إغلاق الـ Modal.
   */
  function bindModalEvents() {
    el.modalBackdrop().addEventListener("click", closeModal);
    el.modalCloseBtn().addEventListener("click", closeModal);
  }

  /**
   * Render list inside modal / توليد قائمة داخل الـ Modal.
   */
  function renderModalList(items) {
    return `
      <div class="muted">اختر عنصرًا للعرض السريع:</div>
      <div class="hr"></div>
      <div style="display:grid;gap:10px;">
        ${items.map(p => `
          <button class="btn btn--ghost" type="button" data-modal-pid="${escapeHTML(p.id)}" style="text-align:right;">
            ${escapeHTML(p.name)} <span class="muted">— ${escapeHTML(p.tier)}</span>
          </button>
        `).join("")}
      </div>
    `;
  }

  /**
   * Open quick view for a product / فتح عرض سريع للمنتج.
   */
  function openProductQuickView(p) {
    const w = getWorld(p.world);
    const is360 = hasTag(p, "360");

    openModal(`عرض سريع — ${p.name}`, `
      <div class="modal-viewer" id="modalViewer"></div>
      <p class="muted" style="margin-top:10px;">
        عالم: <b>${escapeHTML(w?.short || p.world)}</b> • نوع: <b>${escapeHTML(p.type)}</b> • فئة: <b>${escapeHTML(p.tier)}</b>
      </p>
      <div class="hr"></div>
      <div class="row">
        <button class="btn btn--primary" type="button" data-qv-add>إضافة للسلة</button>
        <a class="btn btn--ghost" href="#/product/${escapeHTML(p.id)}">التفاصيل</a>
        <a class="btn btn--ghost" href="#/world/${escapeHTML(p.world)}">العالم</a>
      </div>
      <p class="muted" style="margin-top:10px;">${is360 ? "اسحب للتدوير — عارض 360 فعلي (Placeholder Frames)." : "Preview ثابت."}</p>
    `);

    mountViewer360(document.getElementById("modalViewer"), p);
    document.querySelector("[data-qv-add]")?.addEventListener("click", () => addToCart(p.id));
  }

  /**
   * Add product to cart / إضافة منتج للسلة.
   */
  function addToCart(productId, qty = 1) {
    const pid = String(productId || "");
    const q = Math.max(1, Math.min(99, Number(qty) || 1));

    const prod = getProduct(pid);
    if (!prod) return;

    const found = state.cart.items.find(it => it.id === pid);
    if (found) {
      found.qty = Math.max(1, Math.min(99, found.qty + q));
    } else {
      state.cart.items.push({ id: pid, qty: q });
    }

    persist();
    updateCartBadge();
    toast(`تمت إضافة: ${prod.name}`);
  }

  /**
   * Set cart item quantity / تعيين كمية عنصر بالسلة.
   */
  function setCartQty(productId, qty) {
    const pid = String(productId || "");
    const q = Math.max(0, Math.min(99, Number(qty) || 0));

    const it = state.cart.items.find(x => x.id === pid);
    if (!it) return;

    if (q <= 0) {
      state.cart.items = state.cart.items.filter(x => x.id !== pid);
    } else {
      it.qty = q;
    }

    persist();
    updateCartBadge();
  }

  /**
   * Remove product from cart / حذف منتج من السلة.
   */
  function removeFromCart(productId) {
    const pid = String(productId || "");
    state.cart.items = state.cart.items.filter(x => x.id !== pid);
    persist();
    updateCartBadge();
  }

  /**
   * Clear cart / تفريغ السلة.
   */
  function clearCart() {
    state.cart.items = [];
    persist();
    updateCartBadge();
  }
// =========================================================
// 7) Event Binding
// ربط الأحداث
// =========================================================
/**
 * Bind Hub events / ربط أحداث الصفحة الرئيسية.
 */
function bindHubEvents()
 {
    document.getElementById("worldGrid")?.querySelectorAll("[data-world-id]").forEach(card => {
      const wid = card.getAttribute("data-world-id");
      const open = () => openWorldSheet(wid, card);

      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    

    // Premium: Worlds carousel pills (go to world route) + drag scrolling
    document.querySelectorAll("[data-go-world]").forEach(btn => {
      const wid = btn.getAttribute("data-go-world");
      btn.addEventListener("click", () => {
        if (!wid) return;
        location.hash = `#/world/${encodeURIComponent(wid)}`;
      });
    });
// Premium: Worlds carousel pills (open sheet) + drag scrolling
    document.querySelectorAll("[data-open-world-sheet]").forEach(btn => {
      const wid = btn.getAttribute("data-open-world-sheet");
      btn.addEventListener("click", () => openWorldSheet(wid, btn));
    });

    const strip = document.getElementById("worldStrip");
    if (strip) {
      let isDown = false;
      let startX = 0;
      let scrollLeft = 0;

      strip.addEventListener("pointerdown", (e) => {
        isDown = true;
        strip.setPointerCapture(e.pointerId);
        startX = e.clientX;
        scrollLeft = strip.scrollLeft;
        strip.classList.add("is-dragging");
      });

      strip.addEventListener("pointermove", (e) => {
        if (!isDown) return;
        const dx = e.clientX - startX;
        strip.scrollLeft = scrollLeft - dx;
      });

      const endDrag = () => {
        isDown = false;
        strip.classList.remove("is-dragging");
      };

      strip.addEventListener("pointerup", endDrag);
      strip.addEventListener("pointercancel", endDrag);
      strip.addEventListener("pointerleave", endDrag);
    }

    document.querySelector("[data-open-spotlight]")?.addEventListener("click", () => {
      document.getElementById("spotlightRow")?.scrollIntoView({ behavior:"smooth", block:"start" });
      setBottomNavActive("spotlight");
    });

    document.querySelector("[data-open-premium]")?.addEventListener("click", () => {
      document.getElementById("premiumRow")?.scrollIntoView({ behavior:"smooth", block:"start" });
    });
  }

  /**
   * Bind product card actions / ربط أزرار كروت المنتجات.
   */
  
  // =========================================================
  // Premium Transitions (Plan C)
  // - Shared-element-like product image transition (FLIP)
  // - Page fade/slide transitions
  // =========================================================

  const motionOK = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function captureHero(productId, imgEl) {
    if (!imgEl) return;
    const rect = imgEl.getBoundingClientRect();
    state._hero = {
      id: productId,
      src: imgEl.currentSrc || imgEl.getAttribute("src") || "",
      rect: { left: rect.left, top: rect.top, width: rect.width, height: rect.height },
      ts: Date.now()
    };
  }

  function runHeroFlip(productId) {
    const hero = state._hero;
    if (!hero || hero.id !== productId) return;
    // expire quickly to avoid weird jumps
    if (Date.now() - hero.ts > 1500) { state._hero = null; return; }

    const toImg = document.querySelector(`[data-hero-id="prod-${CSS.escape(productId)}"]`);
    if (!toImg) { state._hero = null; return; }

    const toRect = toImg.getBoundingClientRect();

    // Create overlay image at FROM rect
    const overlay = document.createElement("img");
    overlay.src = hero.src;
    overlay.alt = "";
    overlay.className = "hero-fly";
    overlay.style.left = `${hero.rect.left}px`;
    overlay.style.top = `${hero.rect.top}px`;
    overlay.style.width = `${hero.rect.width}px`;
    overlay.style.height = `${hero.rect.height}px`;

    document.body.appendChild(overlay);

    // Hide destination image during animation
    toImg.style.visibility = "hidden";

    requestAnimationFrame(() => {
      overlay.style.left = `${toRect.left}px`;
      overlay.style.top = `${toRect.top}px`;
      overlay.style.width = `${toRect.width}px`;
      overlay.style.height = `${toRect.height}px`;
      overlay.style.opacity = "1";
    });

    const done = () => {
      overlay.removeEventListener("transitionend", done);
      overlay.remove();
      toImg.style.visibility = "";
      state._hero = null;
    };
    overlay.addEventListener("transitionend", done);
  }

  function enhanceImages() {
    document.querySelectorAll("img.is-skel").forEach(img => {
      const markLoaded = () => img.classList.add("is-loaded");
      if (img.complete && img.naturalWidth > 0) markLoaded();
      else img.addEventListener("load", markLoaded, { once: true });
    });
  }

  function withPageTransition(renderFn) {
    const root = el.viewRoot();
    if (!root) { renderFn(); enhanceImages(); return; }

    // Prefer native View Transitions API when available
    if (document.startViewTransition && motionOK) {
      document.startViewTransition(() => {
        renderFn();
      }).finished.finally(() => {
        enhanceImages();
      });
      return;
    }

    if (!motionOK) { renderFn(); enhanceImages(); return; }

    root.classList.add("vt-leave");
    window.setTimeout(() => {
      renderFn();
      enhanceImages();
      root.classList.remove("vt-leave");
      root.classList.add("vt-enter");
      requestAnimationFrame(() => root.classList.add("vt-enter-active"));
      window.setTimeout(() => {
        root.classList.remove("vt-enter", "vt-enter-active");
      }, 240);
    }, 140);
  }

function bindProductEvents() {
    document.querySelectorAll("[data-product-id]").forEach(card => {
      const pid = card.getAttribute("data-product-id");
      const p = getProduct(pid);
      if (!p) return;


      // Card click -> Details (Premium: capture image for FLIP transition)
      card.addEventListener("click", () => {
        const img = card.querySelector("img[data-hero-id]");
        captureHero(p.id, img);
        location.hash = `#/product/${p.id}`;
      });

      card.querySelectorAll("[data-action]").forEach(btn => {
        const action = btn.getAttribute("data-action");
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          if (action === "quickview") openProductQuickView(p);
          if (action === "details") location.hash = `#/product/${p.id}`;
          if (action === "add") addToCart(p.id);
        });
      });
    });
  }

  /**
   * Bind filter chips / ربط شرائح الفلاتر.
   */
  function bindTypeChips() {
    document.querySelectorAll("[data-type]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.activeType = btn.getAttribute("data-type") || "all";
        renderHub(); // re-render with new filter
      });
    });
  }

  /**
   * Bind search input / ربط البحث.
   */
  function bindSearch() {
    el.searchInput().addEventListener("input", (e) => {
      state.search = e.target.value || "";
      router();
    });
  }

  /**
   * Set active bottom-nav tab / تحديد تبويب التنقل السفلي النشط.
   */
  function setBottomNavActive(key) {
    document.querySelectorAll(".bn-item").forEach(b => b.removeAttribute("aria-current"));
    const map = {
      hub: "[data-nav='hub']",
      worlds: "[data-nav='worlds']",
      spotlight: "[data-nav='spotlight']",
      cart: "[data-nav='cart']",
    };
    const elBtn = document.querySelector(map[key] || map.hub);
    if (elBtn) elBtn.setAttribute("aria-current", "page");
  }

  /**
   * Bind bottom-nav navigation / ربط التنقل السفلي.
   */
  function bindBottomNav() {
    document.querySelectorAll(".bn-item").forEach(btn => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-nav");
        if (target === "hub") {
          location.hash = "#/hub";
          return;
        }
        if (target === "worlds") {
          location.hash = "#/hub#worlds";
          setTimeout(() => document.getElementById("worlds")?.scrollIntoView({ behavior:"smooth", block:"start" }), 50);
          return;
        }
        if (target === "spotlight") {
          location.hash = "#/hub";
          setTimeout(() => document.getElementById("spotlightRow")?.scrollIntoView({ behavior:"smooth", block:"start" }), 50);
          return;
        }
        if (target === "cart") {
          location.hash = "#/cart";
          setBottomNavActive("cart");
          return;
        }
      });
    });
  }

  /**
   * Bind topbar cart button / ربط زر السلة في التوب بار.
   */
  function bindTopbarCart() {
    const cartBtn = document.getElementById("cartBtn");
    if (cartBtn) {
      cartBtn.addEventListener("click", () => {
        location.hash = "#/cart";
      });
    }
  }

  // =========================================================
// 8) Router & Boot
// الراوتر والتهيئة
// =========================================================
/**
 * Parse location.hash into route/param / تحليل الـ hash إلى route/param.
 */
function parseHash()
 {
    const h = location.hash || "#/hub";
    // Split by # to handle cases like #/hub#worlds, take the route part (first #)
    const hashParts = h.split("#");
    const routePart = hashParts[1] || "/hub"; // Get the part after the first #
    const parts = routePart.replace(/^\//, "").split("/");
    return { route: parts[0] || "hub", param: parts[1] || null };
  }

  /**
   * Client-side router / راوتر الواجهة (SPA).
   */
  function router() {
    const { route, param } = parseHash();

    // Track last non-product route for better "Back" UX
    const currentHash = location.hash || "#/hub";
    if (!currentHash.startsWith("#/product/")) {
      state.lastNonProductHash = currentHash.includes("#") ? currentHash : currentHash; // keep anchors
    }

    if (route === "hub") {
      setAccent("#7dd3fc");
      withPageTransition(() => renderHub());
      if (location.hash.includes("#worlds")) {
        setTimeout(() => document.getElementById("worlds")?.scrollIntoView({ behavior:"smooth", block:"start" }), 60);
      }
      return;
    }

    if (route === "world" && param) {
      withPageTransition(() => renderWorld(param));
      return;
    }

    if (route === "cart") {
      withPageTransition(() => renderCart());
      return;
    }

    if (route === "product" && param) {
      withPageTransition(() => renderProduct(param));
      return;
    }

    setAccent("#7dd3fc");
    withPageTransition(() => renderHub());
  }

  /**
   * Register service worker / تسجيل Service Worker.
   */
  function registerSW() {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("./service-worker.js").catch(() => {});
  }

  /**
   * App bootstrapping / تهيئة التطبيق.
   */
  function init() {
    loadPersisted();
    updateCartBadge();
    bindSheetEvents();
    bindModalEvents();
    bindSearch();
    bindBottomNav();
    bindTopbarCart();

    window.addEventListener("hashchange", router);
    router();
    registerSW();
  }

  return { init };
})();

document.addEventListener("DOMContentLoaded", APP.init);