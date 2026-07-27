(function () {
  const E = window.Eldawody = window.Eldawody || {};
  const D = window.EldawodyData;

  E.isRoot = !/\/pages\//.test(window.location.pathname.replace(/\\/g, "/"));
  E.url = function (path) {
    if (/^(https?:|#|mailto:|tel:)/.test(path)) return path;
    return `${E.isRoot ? "" : "../"}${path}`;
  };
  E.asset = E.url;

  E.money = function (value) {
    return `${Number(value).toLocaleString("ar-EG")} ج.م`;
  };

  E.escape = function (value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  };

  E.iconButton = function (icon, label, attrs = "") {
    return `<button class="icon-button" type="button" aria-label="${E.escape(label)}" ${attrs}><span aria-hidden="true">${icon}</span></button>`;
  };

  E.materialIcon = function (name, className = "") {
    return `<span class="material-symbols-outlined ${className}" aria-hidden="true">${name}</span>`;
  };

  E.headerIconButton = function (icon, label, attrs = "", className = "") {
    return `<button class="icon-button header-icon-button ${className}" type="button" aria-label="${E.escape(label)}" ${attrs}>${E.materialIcon(icon, "header-icon")}</button>`;
  };

  E.headerIconLink = function (icon, label, href, className = "", attrs = "") {
    return `<a class="icon-button header-icon-button ${className}" href="${href}" aria-label="${E.escape(label)}" ${attrs}>${E.materialIcon(icon, "header-icon")}</a>`;
  };

  E.getState = function (key, fallback) {
    try {
      const parsed = JSON.parse(localStorage.getItem(`eldawody-${key}`));
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  };

  E.setState = function (key, value) {
    localStorage.setItem(`eldawody-${key}`, JSON.stringify(value));
  };

  E.getCart = () => E.getState("cart", []);
  E.getWishlist = () => E.getState("wishlist", []);

  E.header = function (active = "") {
    const cartCount = E.getCart().reduce((sum, item) => sum + Number(item.quantity || 1), 0);
    const page = document.body.dataset.page;
    const navActive = page === "home" && location.hash === "#new-arrivals"
      ? "new"
      : page === "home" && location.hash === "#bestsellers"
        ? "bestsellers"
        : ["offers", "offer"].includes(page)
          ? "offers"
          : page === "sizeFinder"
            ? "size"
            : ["categories", "products", "product"].includes(page)
              ? "categories"
              : active;
    const links = [
      ["categories", "الأقسام", "pages/categories.html"],
      ["new", "وصل حديثًا", "pages/home.html#new-arrivals"],
      ["bestsellers", "الأكثر طلبًا", "pages/home.html#bestsellers"],
      ["offers", "العروض", "pages/offers.html"],
      ["size", "اعرف مقاسك", "pages/size-finder.html?step=type"]
    ];
    return `
      <div class="announcement announcement--rotating" data-announcement-rotator tabindex="0" aria-label="معلومات المتجر">
        <span data-announcement-item>شحن لجميع المحافظات</span><span data-announcement-item hidden>استبدال سهل وواضح</span><span data-announcement-item hidden>فرعان لخدمتك</span><span data-announcement-item hidden>اعرف مقاسك قبل الطلب</span>
      </div>
      <header class="site-header site-header--home">
        <div class="container header-inner">
          <a class="brand" href="${E.url("pages/home.html")}" aria-label="Eldawody — الرئيسية">
            <img class="brand-symbol" src="${E.asset(D.images.symbol)}" alt="">
            <span class="brand-name" lang="en" dir="ltr">Eldawody</span>
          </a>
          <nav class="desktop-nav" aria-label="التنقل الرئيسي">
            ${links.map(([id, label, href]) => {
              if (id === "categories") {
                return `<div class="mega-nav" data-mega-nav><a class="mega-nav__trigger" href="${E.url(href)}" aria-haspopup="true" aria-expanded="false" data-mega-trigger ${navActive === id ? 'aria-current="page"' : ""}>${label}<span class="material-symbols-outlined" aria-hidden="true">expand_more</span></a>
                  <div class="mega-menu" data-mega-menu>
                    <div><span class="eyebrow">تسوّق حسب أسلوبك</span><strong>كل خطوة لها اختيارها</strong><p>انتقل مباشرة إلى المجموعة المناسبة ليومك.</p></div>
                    ${D.categories.map((category) => `<a href="${E.url(`pages/products.html?category=${encodeURIComponent(category.name)}`)}"><span>${category.name}</span><span aria-hidden="true">←</span></a>`).join("")}
                  </div></div>`;
              }
              return `<a href="${E.url(href)}" ${navActive === id ? 'aria-current="page"' : ""}>${label}</a>`;
            }).join("")}
          </nav>
          <div class="header-actions">
            ${E.headerIconLink("search", "البحث", E.url("pages/search.html"), "", 'data-prefetch="viewport"')}
            ${E.headerIconLink("favorite", "المفضلة", E.url("pages/wishlist.html"), "header-action--wide")}
            <a class="icon-button header-icon-button" aria-label="سلة التسوق" href="${E.url("pages/cart.html")}" data-prefetch="viewport">
              ${E.materialIcon("shopping_cart", "header-icon")}
              ${cartCount ? `<span class="badge-count" data-cart-count>${cartCount}</span>` : `<span class="badge-count" data-cart-count hidden>0</span>`}
            </a>
            ${E.headerIconLink("person", "الحساب", E.url("pages/account.html"), "header-action--wide")}
            <button class="icon-button header-icon-button header-action--theme" type="button" aria-label="تبديل الوضع" data-action="theme">
              <span class="material-symbols-outlined header-icon" aria-hidden="true" data-theme-icon>dark_mode</span>
            </button>
            ${E.headerIconButton("menu", "فتح القائمة", 'data-action="open-mobile-menu" aria-haspopup="dialog"', "header-action--menu")}
          </div>
        </div>
      </header>`;
  };

  E.mobileMenu = function (active = "") {
    const page = document.body.dataset.page;
    const navActive = page === "home" && location.hash === "#new-arrivals"
      ? "new"
      : page === "home" && location.hash === "#bestsellers"
        ? "bestsellers"
        : ["offers", "offer"].includes(page)
          ? "offers"
          : page === "sizeFinder"
            ? "size"
            : active;
    const links = [
      ["home", "الرئيسية", "home", "pages/home.html"],
      ["categories", "الأقسام", "category", "pages/categories.html"],
      ["new", "وصل حديثًا", "new_releases", "pages/home.html#new-arrivals"],
      ["bestsellers", "الأكثر طلبًا", "workspace_premium", "pages/home.html#bestsellers"],
      ["offers", "العروض", "sell", "pages/offers.html"],
      ["size", "اعرف مقاسك", "straighten", "pages/size-finder.html?step=type"],
      ["wishlist", "المفضلة", "favorite", "pages/wishlist.html"],
      ["branches", "الفروع", "location_on", "pages/branches.html"],
      ["account", "الحساب", "person", "pages/account.html"],
      ["about", "من نحن", "info", "pages/about.html"]
    ];

    return `<div class="modal__header">
      <strong>القائمة</strong>
      ${E.headerIconButton("close", "إغلاق القائمة", 'data-action="close-overlay"')}
    </div>
    <div class="modal__body mobile-menu">
      <nav class="mobile-menu__links" aria-label="قائمة الموقع">
        ${links.map(([id, label, icon, href]) => `<a href="${E.url(href)}" ${navActive === id ? 'aria-current="page"' : ""}>${E.materialIcon(icon)}<span>${label}</span></a>`).join("")}
      </nav>
      <button class="mobile-menu__theme" type="button" data-action="theme">
        <span class="material-symbols-outlined header-icon" aria-hidden="true" data-theme-icon>dark_mode</span><span data-theme-label>الوضع الداكن</span>
      </button>
    </div>`;
  };

  E.footer = function () {
    return `
      <footer class="site-footer">
        <div class="container footer-grid">
          <div class="footer-brand">
            <img class="brand-wordmark" src="${E.asset(D.images.wordmark)}" alt="Eldawody">
            <p class="muted">أحذية رجالية تجمع بين الحرفة المصرية والراحة اليومية.</p>
            <small class="muted">© 2026 Eldawody. جميع الحقوق محفوظة.</small>
          </div>
          <div class="footer-group">
            <h2>التسوق</h2>
            <a href="${E.url("pages/categories.html")}">الأقسام</a>
            <a href="${E.url("pages/products.html")}">جميع المنتجات</a>
            <a href="${E.url("pages/offers.html")}">العروض</a>
          </div>
          <div class="footer-group">
            <h2>الدعم</h2>
            <a href="${E.url("pages/faq.html")}">الأسئلة الشائعة</a>
            <a href="${E.url("pages/shipping-policy.html")}">سياسة الشحن</a>
            <a href="${E.url("pages/return-policy.html")}">الاستبدال والاسترجاع</a>
            <a href="${E.url("pages/contact.html")}">تواصل معنا</a>
          </div>
          <div class="footer-group">
            <h2>المعلومات</h2>
            <a href="${E.url("pages/about.html")}">عن Eldawody</a>
            <a href="${E.url("pages/privacy.html")}">سياسة الخصوصية</a>
            <a href="${E.url("pages/terms.html")}">الشروط والأحكام</a>
          </div>
        </div>
      </footer>`;
  };

  E.bottomNav = function (active = "") {
    const links = [
      ["home", "⌂", "التسوق", "pages/home.html"],
      ["search", "⌕", "البحث", "pages/search.html"],
      ["branches", "⌖", "الفروع", "pages/branches.html"],
      ["wishlist", "♡", "المفضلة", "pages/wishlist.html"],
      ["account", "♙", "الحساب", "pages/account.html"]
    ];
    return `<nav class="bottom-nav" aria-label="التنقل السفلي">
      ${links.map(([id, icon, label, href]) => `<a href="${E.url(href)}" ${active === id ? 'aria-current="page"' : ""}><span aria-hidden="true">${icon}</span><span>${label}</span></a>`).join("")}
    </nav>`;
  };

  E.productCard = function (product) {
    const wished = E.getWishlist().includes(product.id);
    const alternate = product.gallery?.find((image) => image !== product.image);
    const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
    const availableSizes = product.sizes || [];
    const colors = product.colors || [];
    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-card__badges">
          ${product.badge ? `<span class="product-badge">${E.escape(product.badge)}</span>` : ""}
          ${discount ? `<span class="product-badge product-badge--sale">-${discount}%</span>` : ""}
        </div>
        <button class="icon-button product-card__wish" type="button" aria-label="${wished ? "إزالة من المفضلة" : "إضافة إلى المفضلة"}" aria-pressed="${wished}" data-action="wishlist" data-product="${product.id}">
          <span class="material-symbols-outlined" aria-hidden="true">${wished ? "favorite" : "favorite_border"}</span>
        </button>
        <a class="product-card__image-link" href="${E.url(`pages/product.html?id=${product.id}`)}">
          <img class="product-card__image product-card__image--primary" src="${E.asset(product.image)}" alt="${E.escape(product.name)}" loading="lazy" width="640" height="800">
          ${alternate ? `<img class="product-card__image product-card__image--alternate" src="${E.asset(alternate)}" alt="" loading="lazy" width="640" height="800">` : ""}
        </a>
        <div class="product-card__body">
          <div class="product-card__rating" aria-label="تقييم تجريبي ${product.rating} من 5"><span aria-hidden="true">★</span> ${product.rating}<small>(${product.reviewCount})</small></div>
          <a class="product-card__title" href="${E.url(`pages/product.html?id=${product.id}`)}">${E.escape(product.name)}</a>
          <div class="product-card__price"><span class="price">${E.money(product.price)}</span>${product.oldPrice ? `<span class="old-price">${E.money(product.oldPrice)}</span>` : ""}</div>
          <div class="product-card__colors" aria-label="الألوان المتاحة">${colors.slice(0, 4).map((color, index) => `<span style="--dot:${["#3f2d25", "#161616", "#b98558", "#dedbd6"][index] || "#777"}" title="${E.escape(color)}"></span>`).join("")}</div>
          <div class="product-card__sizes" aria-label="المقاسات المتاحة">${availableSizes.slice(0, 5).map((size) => `<span class="${product.unavailableSizes?.includes(size) ? "is-unavailable" : ""}">${size}</span>`).join("")}</div>
          <p class="product-card__stock"><span class="status-dot"></span>${product.stock === 0 ? "غير متاح حاليًا" : product.stock && product.stock < 6 ? `متبقي ${product.stock} فقط` : "متوفر"}</p>
          <button class="button button--secondary product-card__action" type="button" data-action="quick-select" data-product="${product.id}" ${product.stock === 0 ? "disabled" : ""}>${product.stock === 0 ? "غير متاح" : "اختيار المقاس"}</button>
        </div>
      </article>`;
  };

  E.filters = function () {
    return `
      <div class="filter-group">
        <div class="filter-group__heading"><strong>الفئة</strong><span>${D.categories.length}</span></div>
        ${D.categories.map((category) => `<label class="filter-option"><input type="checkbox" name="category" value="${category.name}"><span>${category.name}</span><small>${D.products.filter((product) => product.category === category.name).length}</small></label>`).join("")}
      </div>
      <div class="filter-group">
        <div class="filter-group__heading"><strong>السعر</strong></div>
        <label class="filter-option"><input type="radio" name="price" value="all" checked> الكل</label>
        <label class="filter-option"><input type="radio" name="price" value="under-2000"> أقل من 2000 ج.م</label>
        <label class="filter-option"><input type="radio" name="price" value="over-2000"> 2000 ج.م فأكثر</label>
      </div>
      <div class="filter-group">
        <div class="filter-group__heading"><strong>المقاس</strong></div>
        <div class="filter-size-grid">${[40, 41, 42, 43, 44, 45].map((size) => `<label><input type="checkbox" name="filter-size" value="${size}"><span>${size}</span></label>`).join("")}</div>
      </div>
      <div class="filter-group">
        <div class="filter-group__heading"><strong>التوفر</strong></div>
        <label class="filter-option"><input type="checkbox" name="availability" value="in-stock"><span>المتاح فقط</span></label>
      </div>
      <div class="filter-actions"><button class="button button--block" type="button" data-action="apply-filters">عرض النتائج</button><button class="button button--ghost button--block" type="button" data-action="clear-filters">مسح الكل</button></div>`;
  };

  E.accountMenu = function (active = "") {
    const links = [
      ["account", "نظرة عامة", "pages/account.html"],
      ["profile", "بياناتي الشخصية", "pages/profile.html"],
      ["addresses", "العناوين المحفوظة", "pages/addresses.html"],
      ["orders", "طلباتي", "pages/orders.html"],
      ["notifications", "الإشعارات", "pages/notifications.html"]
    ];
    return `<nav class="surface account-menu" aria-label="قائمة الحساب">
      ${links.map(([id, label, href]) => `<a href="${E.url(href)}" ${active === id ? 'aria-current="page"' : ""}><span>${label}</span><span aria-hidden="true">←</span></a>`).join("")}
      <a href="${E.url("pages/login.html")}" data-action="logout"><span>تسجيل الخروج</span><span aria-hidden="true">↗</span></a>
    </nav>`;
  };

  E.stepper = function (step) {
    const items = [
      ["customer", "بياناتك"],
      ["delivery", "الاستلام"],
      ["payment", "الدفع"]
    ];
    const order = items.findIndex(([id]) => id === (step === "pickup" ? "delivery" : step));
    return `<div class="stepper">${items.map(([id, label], index) => `<div class="stepper__item ${index <= order ? "is-active" : ""}"><span class="stepper__dot">${index < order ? "✓" : index + 1}</span><span>${label}</span></div>`).join("")}</div>`;
  };

  E.showToast = function (message) {
    const root = document.querySelector(".toast-root");
    if (!root) return;
    root.innerHTML = `<div class="toast" role="status">${E.escape(message)}</div>`;
    window.clearTimeout(E.toastTimer);
    E.toastTimer = window.setTimeout(() => { root.innerHTML = ""; }, 2700);
  };

  E.openOverlay = function (content, className = "bottom-sheet", label = "نافذة") {
    const root = document.querySelector("#overlay-root");
    if (!root) return;
    E.overlayOpener = document.activeElement;
    root.innerHTML = `<div class="modal-backdrop"><section class="${className}" role="dialog" aria-modal="true" aria-label="${E.escape(label)}" data-overlay-panel>${content}</section></div>`;
    const backdrop = root.querySelector(".modal-backdrop");
    backdrop?.addEventListener("click", (event) => {
      if (event.target === backdrop) E.closeOverlay();
    });
    root.querySelector("button, input, select, textarea, a")?.focus();
  };

  E.closeOverlay = function () {
    const root = document.querySelector("#overlay-root");
    if (root) root.innerHTML = "";
    if (E.overlayOpener?.isConnected) E.overlayOpener.focus();
    E.overlayOpener = null;
  };

  E.chatState = function (state) {
    const context = E.chatContext || {};
    const recommendations = D.products.filter((item) => !context.category || item.category === context.category).slice(0, 2);
    const product = D.products.find((item) => item.id === context.productId) || recommendations[0] || D.products[2];
    const states = {
      welcome: `<div class="chat-intro"><span class="material-symbols-outlined" aria-hidden="true">support_agent</span><div><strong>أهلًا، أنا مساعد Eldawody</strong><p>أساعدك تختار، تعرف مقاسك أو تتابع طلبك.</p></div></div>
        <div class="chat-quick-grid"><button data-chat-state="preferences"><span class="material-symbols-outlined" aria-hidden="true">recommend</span><span><b>رشّح لي حذاء</b><small>حسب استخدامك</small></span></button><button data-chat-state="tracking"><span class="material-symbols-outlined" aria-hidden="true">local_shipping</span><span><b>تتبع طلبك</b><small>برقم الطلب</small></span></button><button data-chat-state="size"><span class="material-symbols-outlined" aria-hidden="true">straighten</span><span><b>اعرف مقاسك</b><small>مساعدة سريعة</small></span></button></div>`,
      preferences: `<div class="message message--bot">خلينا نبدأ بنوع الخطوة المناسبة ليومك. اختر فئة:</div><div class="chat-choice-grid">${D.categories.slice(0, 6).map((item) => `<button type="button" data-chat-category="${item.name}"><img src="${E.asset(item.image)}" alt=""><span>${item.name}</span></button>`).join("")}</div><button class="text-link" type="button" data-chat-state="welcome">رجوع للاختيارات</button>`,
      recommendations: `<div class="message message--bot">اختيارات ${context.category ? `من فئة ${E.escape(context.category)}` : "مناسبة كبداية"}. راجع المنتج والمقاس قبل الإضافة.</div>
        <div class="chat-products">${recommendations.map((item) => `<article class="chat-product"><img src="${E.asset(item.image)}" alt="${E.escape(item.name)}"><div><strong>${E.escape(item.shortName)}</strong><span class="price">${E.money(item.price)}</span></div><a class="button button--secondary" href="${E.url(`pages/product.html?id=${item.id}`)}">التفاصيل</a><button class="button" data-chat-product="${item.id}" type="button">اختر المقاس</button></article>`).join("")}</div><button class="text-link" data-chat-state="preferences" type="button">تغيير الفئة</button>`,
      size: `<div class="message message--bot">${context.productId ? `اختر مقاسك لإضافة ${E.escape(product.shortName)}.` : "لو مش متأكد من المقاس، استخدم أداة القياس أولًا."}</div>${context.productId ? `<div class="size-options">${product.sizes.map((size) => `<button class="size-option ${product.unavailableSizes?.includes(size) ? "is-unavailable" : ""}" data-chat-size="${size}" data-product="${product.id}" ${product.unavailableSizes?.includes(size) ? "disabled" : ""}>${size}</button>`).join("")}</div>` : `<a class="button button--block" href="${E.url("pages/size-finder.html?step=type")}">ابدأ أداة معرفة المقاس</a>`}`,
      added: `<div class="message message--bot">تمت إضافة المنتج إلى السلة بنجاح ✅</div><article class="surface stack" style="padding:12px"><strong>${product.name}</strong><span class="price">${E.money(product.price)}</span><a class="button" href="${E.url("pages/cart.html")}">عرض السلة</a></article>`,
      tracking: `<div class="message message--bot">اكتب رقم الطلب، وسأفتح لك صفحة التتبع التفصيلية.</div><form class="chat-track-form" data-chat-track-form><input class="input" name="order" value="ED-10482" aria-label="رقم الطلب" pattern="ED-[0-9]{5}" required><button class="button" type="submit">تتبع طلبي</button></form>`,
      "tracking-result": `<div class="message message--bot">طلب ED-10482 خرج للتوصيل ومتوقع وصوله اليوم.</div><a class="button button--secondary" href="${E.url("pages/track-order.html")}">عرض التفاصيل</a>`,
      unknown: `<div class="message message--bot">معلش، مش فاهم طلبك بدقة. اختر واحدًا من الخيارات.</div><div class="stack"><button class="button button--secondary" data-chat-state="recommendations">ابحث عن منتج</button><button class="button button--secondary" data-chat-state="size">اعرف مقاسي</button><button class="button button--secondary" data-chat-state="handoff">خدمة العملاء</button></div>`,
      waiting: `<div class="message message--bot">جاري البحث عن موظف متاح…</div><div class="skeleton" style="height:80px"></div><button class="button button--secondary" data-chat-state="handoff">الاتصال عبر واتساب</button>`,
      handoff: `<div class="message message--bot">يمكنك مواصلة المحادثة مع فريق خدمة العملاء عبر واتساب.</div><a class="button button--block" href="https://wa.me/201299997018" target="_blank" rel="noopener">فتح واتساب</a><small class="muted">لن نؤكد حجزًا أو توفرًا قبل رد الفريق.</small>`,
      history: `<div class="message message--bot">المحادثات السابقة</div>${["متابعة الطلب ED-10482", "مساعدة في معرفة المقاس", "توفير حذاء كاجوال"].map((text) => `<button class="button button--secondary button--block" data-chat-state="welcome">${text}</button>`).join("")}`,
      rating: `<div class="message message--bot">رأيك يهمنا. قيّم تجربتك مع مساعد Eldawody.</div><div class="cluster" style="font-size:2rem"><button class="icon-button" data-rating="1">★</button><button class="icon-button" data-rating="2">★</button><button class="icon-button" data-rating="3">★</button><button class="icon-button" data-rating="4">★</button><button class="icon-button" data-rating="5">★</button></div><button class="button" data-action="submit-rating">إرسال التقييم</button>`
    };
    return states[state] || states.welcome;
  };

  E.chatPanel = function (state = "welcome") {
    return `<aside class="chat-panel" aria-label="مساعد Eldawody" data-chat-panel>
      <div class="chat-header"><div><strong>مساعد Eldawody</strong><div class="muted" style="font-size:.7rem">متصل الآن</div></div>${E.iconButton("×", "إغلاق المساعد", 'data-action="close-chat"')}</div>
      <div class="chat-body" data-chat-body>${E.chatState(state)}</div>
      <form class="chat-composer" data-chat-form><input class="input" name="message" placeholder="اكتب رسالتك هنا…" aria-label="رسالتك"><button class="icon-button" aria-label="إرسال" type="submit">➤</button></form>
    </aside>`;
  };

  E.mountShell = function (active) {
    document.body.classList.add("has-bottom-nav");
    const shell = document.querySelector("#site-shell");
    if (shell) shell.innerHTML = E.header(active);
    const after = document.querySelector("#after-main");
    if (after) after.innerHTML = `${E.footer()}${E.bottomNav(active)}<button class="chat-launcher" type="button" aria-label="فتح مساعد Eldawody" data-action="open-chat"><span class="chat-launcher__label">مساعد <span lang="en" dir="ltr">Eldawody</span></span><span class="material-symbols-outlined chat-launcher__icon" aria-hidden="true">support_agent</span><span class="chat-launcher__status" aria-hidden="true"></span></button>`;
  };
})();
