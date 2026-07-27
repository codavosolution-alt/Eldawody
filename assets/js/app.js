(function () {
  const E = window.Eldawody;
  const D = window.EldawodyData;
  const page = document.body.dataset.page;
  const active = document.body.dataset.active || page;
  const main = document.querySelector("#app-main");
  const isSplash = page === "splash";
  let arrivingFromSplash = false;

  if (page === "home") {
    const splashArrivalParam = new URLSearchParams(location.search).get("arrival") === "splash";
    try {
      arrivingFromSplash = splashArrivalParam || sessionStorage.getItem("eldawody-splash-arrival") === "1";
      sessionStorage.removeItem("eldawody-splash-arrival");
    } catch {
      arrivingFromSplash = splashArrivalParam;
    }
    if (splashArrivalParam) history.replaceState(history.state, "", `${location.pathname}${location.hash}`);
    if (arrivingFromSplash) document.documentElement.classList.add("splash-home-enter");
  }

  if (!isSplash) E.mountShell(active);
  const renderer = window.PageRenderers?.[page];
  if (main && renderer) main.innerHTML = renderer();
  if (arrivingFromSplash) {
    document.body.insertAdjacentHTML("afterbegin", `<div class="home-entry-curtain" aria-hidden="true">
      <span class="home-entry-curtain__brand"><img src="${E.asset(D.images.symbol)}" alt=""><b lang="en" dir="ltr">Eldawody</b></span>
    </div>`);
    const entryCurtain = document.querySelector(".home-entry-curtain");
    document.querySelector(".skip-link")?.insertAdjacentElement("afterend", entryCurtain);
    const entryStage = document.createElement("div");
    entryStage.className = "home-entry-circle-stage";
    [document.querySelector("#site-shell"), main, document.querySelector("#after-main")].forEach((node) => {
      if (node) entryStage.append(node);
    });
    entryCurtain?.insertAdjacentElement("afterend", entryStage);
    window.setTimeout(() => {
      while (entryStage.firstChild) entryStage.parentNode?.insertBefore(entryStage.firstChild, entryStage);
      entryStage.remove();
      entryCurtain?.remove();
    }, 1320);
  }
  if (page === "product") document.body.classList.add("has-sticky-buy");
  if (main && !renderer) {
    main.innerHTML = `<section class="section"><div class="container status-state"><span class="status-state__icon">404</span><h1>الصفحة غير موجودة</h1><p class="muted">لم نتمكن من العثور على الصفحة المطلوبة.</p><a class="button" href="${E.url("pages/home.html")}">العودة للرئيسية</a></div></section>`;
  }

  function initMetadata() {
    const description = document.querySelector('meta[name="description"]');
    if (page === "product") {
      const productId = new URLSearchParams(location.search).get("id");
      const product = D.products.find((item) => item.id === productId) || D.products[0];
      document.title = `${product.shortName} — Eldawody`;
      if (description) description.content = `${product.name} من Eldawody. اختر اللون والمقاس وطريقة الاستلام المناسبة.`;
      const schema = document.createElement("script");
      schema.type = "application/ld+json";
      schema.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        image: product.gallery.map((image) => new URL(E.asset(image), location.href).href),
        description: product.description || product.material,
        brand: { "@type": "Brand", name: "Eldawody" },
        category: product.category,
        offers: {
          "@type": "Offer",
          priceCurrency: "EGP",
          price: product.price,
          availability: product.stock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
          url: location.href
        }
      });
      document.head.appendChild(schema);
    }
    if (page === "products") {
      const category = new URLSearchParams(location.search).get("category");
      document.title = `${category ? `أحذية ${category}` : "كل المنتجات"} — Eldawody`;
      if (description) description.content = `تصفح ${category ? `مجموعة ${category}` : "مجموعة الأحذية الرجالية"} من Eldawody مع فلاتر المقاس والسعر والتوفر.`;
    }
    if (page === "search" && description) description.content = "ابحث في أحذية Eldawody الرجالية بالاسم أو الفئة أو نوع الاستخدام.";
  }

  initMetadata();

  const systemState = new URLSearchParams(location.search).get("system");
  if (main && systemState) {
    const states = {
      loading: `<section class="section"><div class="container stack" aria-busy="true"><h1 class="visually-hidden">جارٍ تحميل المحتوى</h1><div class="skeleton" style="height:220px"></div><div class="product-grid">${Array.from({ length: 4 }, () => `<div class="surface stack" style="padding:12px"><div class="skeleton" style="aspect-ratio:1"></div><div class="skeleton"></div><div class="skeleton" style="width:60%"></div></div>`).join("")}</div></div></section>`,
      empty: `<section class="section"><div class="container empty-state"><span class="empty-state__icon">□</span><h1>لا توجد نتائج بعد</h1><p class="muted">ابدأ البحث أو استعرض المنتجات المتاحة.</p><a class="button" href="${E.url("pages/products.html")}">تسوق الآن</a></div></section>`,
      error: `<section class="section"><div class="container status-state"><span class="status-state__icon">!</span><h1>حدث خطأ غير متوقع</h1><p class="muted">تعذر تحميل المحتوى. حاول مرة أخرى.</p><button class="button" data-action="system-retry">إعادة المحاولة</button></div></section>`,
      offline: `<section class="section"><div class="container status-state"><span class="status-state__icon">⌁</span><h1>لا يوجد اتصال بالإنترنت</h1><p class="muted">تحقق من اتصالك ثم أعد المحاولة.</p><button class="button" data-action="system-retry">إعادة المحاولة</button></div></section>`,
      success: `<section class="section"><div class="container status-state"><span class="status-state__icon" style="background:var(--color-success-soft);color:var(--color-success)">✓</span><h1>تمت العملية بنجاح</h1><p class="muted">تم حفظ التغييرات المطلوبة.</p><a class="button" href="${E.url("pages/home.html")}">العودة للرئيسية</a></div></section>`,
      "404": `<section class="section"><div class="container status-state"><span class="status-state__icon">404</span><h1>الصفحة غير موجودة</h1><p class="muted">الرابط غير صحيح أو تم نقله.</p><a class="button" href="${E.url("pages/home.html")}">العودة للرئيسية</a></div></section>`
    };
    if (states[systemState]) main.innerHTML = states[systemState];
  }

  let splashExitTimer = null;
  let splashCounterTimer = null;
  const splashTimer = page === "splash" ? window.setTimeout(() => {
    try {
      sessionStorage.setItem("eldawody-splash-arrival", "1");
    } catch {
      // The visual transition still works through the View Transitions API.
    }
    window.location.href = E.url("pages/home.html?arrival=splash");
  }, 2000) : null;

  if (page === "splash") {
    let remainingSeconds = 2;
    splashCounterTimer = window.setInterval(() => {
      remainingSeconds = Math.max(1, remainingSeconds - 1);
      const counter = document.querySelector(".splash__counter");
      if (counter) counter.textContent = String(remainingSeconds).padStart(2, "0");
      if (remainingSeconds === 1) window.clearInterval(splashCounterTimer);
    }, 1000);
    splashExitTimer = window.setTimeout(() => {
      document.querySelector(".splash")?.classList.add("is-exiting");
    }, 1700);
  }

  if (arrivingFromSplash) {
    window.setTimeout(() => document.documentElement.classList.remove("splash-home-enter"), 1420);
  }

  function updateCounts() {
    const count = E.getCart().reduce((sum, item) => sum + Number(item.quantity || 1), 0);
    document.querySelectorAll("[data-cart-count]").forEach((node) => {
      const changed = node.textContent !== String(count);
      node.textContent = count;
      node.hidden = !count;
      if (changed && count) {
        node.classList.remove("is-updated");
        requestAnimationFrame(() => node.classList.add("is-updated"));
      }
    });
  }

  function addToCart(productId, size = 42, color = "بني داكن", quantity = 1) {
    const cart = E.getCart();
    const existing = cart.find((item) => item.productId === productId && Number(item.size) === Number(size));
    if (existing) existing.quantity += Number(quantity);
    else cart.push({ productId, size: Number(size), color, quantity: Number(quantity) });
    E.setState("cart", cart);
    updateCounts();
    E.showToast("تمت إضافة المنتج إلى السلة.");
  }

  function updateCart(productId, size, delta, remove = false) {
    const cart = E.getCart();
    const item = cart.find((entry) => entry.productId === productId && Number(entry.size) === Number(size));
    let next = cart;
    if (remove) {
      next = cart.filter((entry) => !(entry.productId === productId && Number(entry.size) === Number(size)));
    } else if (item) {
      item.quantity = Math.max(0, Number(item.quantity) + Number(delta));
      next = cart.filter((entry) => entry.quantity > 0);
    }
    E.setState("cart", next);
    window.location.reload();
  }

  function toggleWishlist(button) {
    const productId = button.dataset.product;
    const wishlist = E.getWishlist();
    const exists = wishlist.includes(productId);
    const next = exists ? wishlist.filter((id) => id !== productId) : [...wishlist, productId];
    E.setState("wishlist", next);
    document.querySelectorAll(`[data-action="wishlist"][data-product="${CSS.escape(productId)}"]`).forEach((node) => {
      node.setAttribute("aria-pressed", String(!exists));
      const icon = node.querySelector(".material-symbols-outlined") || node.querySelector("span");
      if (icon) icon.textContent = icon.classList.contains("material-symbols-outlined") ? (exists ? "favorite_border" : "favorite") : (exists ? "♡" : "♥");
      node.setAttribute("aria-label", exists ? "إضافة إلى المفضلة" : "إزالة من المفضلة");
      node.classList.remove("is-loved");
      if (!exists) requestAnimationFrame(() => node.classList.add("is-loved"));
    });
    if (page === "wishlist" && exists) {
      const card = button.closest(".product-card");
      if (card) {
        card.style.opacity = "0";
        card.style.transform = "scale(.98)";
        window.setTimeout(() => card.remove(), 180);
      }
    }
    E.showToast(exists ? "تمت إزالة المنتج من المفضلة." : "تمت إضافة المنتج إلى المفضلة.");
  }

  function renderProducts(products) {
    const grid = document.querySelector("[data-products-grid]");
    if (!grid) return;
    grid.setAttribute("aria-busy", "true");
    grid.innerHTML = products.length ? products.map(E.productCard).join("") : `<div class="empty-state products-empty"><span class="empty-state__icon material-symbols-outlined">search_off</span><h2>لم نجد اختيارًا مطابقًا</h2><p class="muted">غيّر المقاس أو السعر، أو امسح الفلاتر للعودة إلى المجموعة الكاملة.</p><button class="button" type="button" data-action="clear-filters">عرض كل المنتجات</button></div>`;
    grid.setAttribute("aria-busy", "false");
    const count = document.querySelector("[data-result-count]");
    if (count) count.textContent = products.length === 1 ? "منتج واحد" : `${products.length} منتجات`;
  }

  function activeFilterState(categoryOverride) {
    const category = categoryOverride !== undefined ? categoryOverride : document.querySelector("[data-category-filter].is-active")?.dataset.categoryFilter || "";
    const categories = [...new Set([...document.querySelectorAll('input[name="category"]:checked')].map((input) => input.value))];
    const sizes = [...new Set([...document.querySelectorAll('input[name="filter-size"]:checked')].map((input) => Number(input.value)))];
    const price = document.querySelector('input[name="price"]:checked')?.value || "all";
    const inStock = Boolean(document.querySelector('input[name="availability"]:checked'));
    const sort = document.querySelector("[data-sort-products]")?.value || "recommended";
    return { category, categories, sizes, price, inStock, sort };
  }

  function renderActiveFilters(state) {
    const root = document.querySelector("[data-active-filters]");
    const entries = [];
    if (state.category) entries.push(["category", state.category]);
    state.categories.forEach((value) => entries.push(["category-check", value]));
    state.sizes.forEach((value) => entries.push(["size", `مقاس ${value}`, value]));
    if (state.price !== "all") entries.push(["price", state.price === "under-2000" ? "أقل من 2000 ج.م" : "2000 ج.م فأكثر"]);
    if (state.inStock) entries.push(["availability", "المتاح فقط"]);
    if (root) {
      root.hidden = !entries.length;
      root.innerHTML = entries.map(([type, label, value = label]) => `<button class="active-filter" type="button" data-action="remove-filter" data-filter-type="${type}" data-filter-value="${E.escape(value)}">${E.escape(label)} <span aria-hidden="true">×</span></button>`).join("") + (entries.length ? `<button class="text-link" type="button" data-action="clear-filters">مسح الكل</button>` : "");
    }
    document.querySelectorAll("[data-filter-count]").forEach((node) => {
      node.textContent = entries.length;
      node.hidden = !entries.length;
    });
  }

  function syncProductUrl(state) {
    if (page !== "products") return;
    const url = new URL(location.href);
    ["category", "categories", "sizes", "price", "stock", "sort"].forEach((key) => url.searchParams.delete(key));
    if (state.category) url.searchParams.set("category", state.category);
    if (state.categories.length) url.searchParams.set("categories", state.categories.join(","));
    if (state.sizes.length) url.searchParams.set("sizes", state.sizes.join(","));
    if (state.price !== "all") url.searchParams.set("price", state.price);
    if (state.inStock) url.searchParams.set("stock", "1");
    if (state.sort !== "recommended") url.searchParams.set("sort", state.sort);
    history.replaceState(history.state, "", url);
  }

  function applyProductFilters(categoryOverride) {
    let products = [...D.products];
    const state = activeFilterState(categoryOverride);
    if (state.category) products = products.filter((product) => product.category === state.category);
    if (state.categories.length) products = products.filter((product) => state.categories.includes(product.category));
    if (state.sizes.length) products = products.filter((product) => state.sizes.some((size) => product.sizes.includes(size) && !product.unavailableSizes?.includes(size)));
    if (state.price === "under-2000") products = products.filter((product) => product.price < 2000);
    if (state.price === "over-2000") products = products.filter((product) => product.price >= 2000);
    if (state.inStock) products = products.filter((product) => product.stock > 0);
    if (state.sort === "price-asc") products.sort((a, b) => a.price - b.price);
    if (state.sort === "price-desc") products.sort((a, b) => b.price - a.price);
    if (state.sort === "rating") products.sort((a, b) => b.rating - a.rating);
    if (state.sort === "newest") products.reverse();
    renderProducts(products);
    renderActiveFilters(state);
    syncProductUrl(state);
    E.closeOverlay();
  }

  function searchHistory() {
    try {
      return JSON.parse(localStorage.getItem("eldawody-search-history") || "[]").filter(Boolean).slice(0, 6);
    } catch {
      return [];
    }
  }

  function renderSearchHistory() {
    const root = document.querySelector("[data-search-history]");
    if (!root) return;
    const historyItems = searchHistory();
    root.innerHTML = historyItems.length ? historyItems.map((term) => `<button class="chip" type="button" data-search-term="${E.escape(term)}"><span class="material-symbols-outlined" aria-hidden="true">history</span>${E.escape(term)}</button>`).join("") : `<p class="muted">عمليات البحث التي تنفذها ستظهر هنا على هذا الجهاز.</p>`;
  }

  function saveSearch(query) {
    const term = query.trim();
    if (term.length < 2) return;
    const next = [term, ...searchHistory().filter((item) => item !== term)].slice(0, 6);
    localStorage.setItem("eldawody-search-history", JSON.stringify(next));
    renderSearchHistory();
  }

  function search(query, options = {}) {
    const normalized = query.trim().toLowerCase();
    const results = normalized ? D.products.filter((product) => `${product.name} ${product.category}`.toLowerCase().includes(normalized)) : [];
    const root = document.querySelector("[data-search-results]");
    const count = document.querySelector("[data-search-count]");
    const heading = document.querySelector("[data-search-heading]");
    const suggestions = document.querySelector("[data-search-suggestions]");
    if (root) root.innerHTML = results.length ? results.map(E.productCard).join("") : normalized ? `<div class="empty-state products-empty"><span class="empty-state__icon material-symbols-outlined">search_off</span><h2>لا توجد نتيجة مطابقة</h2><p class="muted">جرّب كلمة أقصر مثل “كلاسيك” أو “رياضي”، أو استعرض الفئات بالأسفل.</p><a class="button" href="${E.url("pages/products.html")}">عرض كل المنتجات</a></div>` : "";
    if (count) count.textContent = normalized ? (results.length === 1 ? "نتيجة واحدة" : `${results.length} نتائج`) : "ابدأ الكتابة لعرض النتائج";
    if (heading) heading.textContent = normalized ? `نتائج “${query.trim()}”` : "ابدأ بكلمة واحدة";
    if (suggestions) {
      const categoryMatches = D.categories.filter((item) => item.name.includes(query.trim())).slice(0, 3);
      suggestions.hidden = !normalized || (!results.length && !categoryMatches.length);
      suggestions.innerHTML = normalized ? `<span class="search-suggestions__label">اقتراحات مباشرة</span>${categoryMatches.map((item) => `<a href="${E.url(`pages/products.html?category=${encodeURIComponent(item.name)}`)}"><span class="material-symbols-outlined" aria-hidden="true">category</span><span><b>${item.name}</b><small>استعرض الفئة</small></span></a>`).join("")}${results.slice(0, 3).map((product) => `<a href="${E.url(`pages/product.html?id=${product.id}`)}"><img src="${E.asset(product.image)}" alt=""><span><b>${E.escape(product.shortName)}</b><small>${E.money(product.price)}</small></span></a>`).join("")}` : "";
    }
    if (options.commit) {
      saveSearch(query);
      const url = new URL(location.href);
      normalized ? url.searchParams.set("q", query.trim()) : url.searchParams.delete("q");
      history.replaceState(history.state, "", url);
      if (suggestions) suggestions.hidden = true;
    }
  }

  function setGalleryImage(index) {
    const thumbs = [...document.querySelectorAll("[data-gallery-image]")];
    if (!thumbs.length) return;
    const nextIndex = (Number(index) + thumbs.length) % thumbs.length;
    const thumb = thumbs[nextIndex];
    const main = document.querySelector("[data-gallery-main]");
    if (main) {
      main.classList.remove("is-changing");
      requestAnimationFrame(() => {
        main.src = thumb.dataset.galleryImage;
        main.classList.add("is-changing");
      });
    }
    thumbs.forEach((node, itemIndex) => node.setAttribute("aria-pressed", String(itemIndex === nextIndex)));
    const counter = document.querySelector("[data-gallery-current]");
    if (counter) counter.textContent = nextIndex + 1;
    E.galleryIndex = nextIndex;
    const lightboxImage = document.querySelector("[data-lightbox-image]");
    if (lightboxImage) lightboxImage.src = thumb.dataset.galleryImage;
  }

  function openLightbox() {
    const thumbs = [...document.querySelectorAll("[data-gallery-image]")];
    if (!thumbs.length) return;
    const current = Number(E.galleryIndex || 0);
    E.openOverlay(`<div class="lightbox-toolbar"><span>${current + 1} / ${thumbs.length}</span><div><button class="icon-button" type="button" data-action="lightbox-zoom" aria-label="تكبير الصورة"><span class="material-symbols-outlined">zoom_in</span></button><button class="icon-button" type="button" data-action="close-overlay" aria-label="إغلاق"><span class="material-symbols-outlined">close</span></button></div></div><div class="lightbox-stage"><button class="icon-button lightbox-arrow lightbox-arrow--prev" type="button" data-action="lightbox-prev" aria-label="الصورة السابقة"><span class="material-symbols-outlined">chevron_right</span></button><img src="${thumbs[current].dataset.galleryImage}" alt="صورة مكبرة للمنتج" data-lightbox-image><button class="icon-button lightbox-arrow lightbox-arrow--next" type="button" data-action="lightbox-next" aria-label="الصورة التالية"><span class="material-symbols-outlined">chevron_left</span></button></div>`, "modal product-lightbox", "معرض صور المنتج");
  }

  function openQuickSelect(productId) {
    const product = D.products.find((item) => item.id === productId);
    if (!product) return;
    const sizes = product.sizes.map((size) => {
      const unavailable = product.unavailableSizes?.includes(size);
      return `<button class="size-option ${unavailable ? "is-unavailable" : ""}" type="button" data-quick-size="${size}" aria-pressed="false" ${unavailable ? "disabled" : ""}>${size}</button>`;
    }).join("");
    E.openOverlay(`<div class="modal__header"><div><strong>اختر المقاس</strong><small class="muted">${E.escape(product.shortName)}</small></div><button class="icon-button" data-action="close-overlay" aria-label="إغلاق"><span class="material-symbols-outlined">close</span></button></div><div class="modal__body stack"><div class="quick-product"><img src="${E.asset(product.image)}" alt=""><div><strong>${E.escape(product.shortName)}</strong><span class="price">${E.money(product.price)}</span></div></div><div class="size-options">${sizes}</div><p class="field-error" data-quick-error hidden>اختر المقاس المتاح أولًا.</p><button class="button button--block" type="button" data-action="quick-add-size" data-product="${product.id}">أضف إلى السلة</button></div>`, "bottom-sheet", "اختيار مقاس المنتج");
  }

  function openChat(state = "welcome") {
    document.querySelector("[data-chat-panel]")?.remove();
    document.body.insertAdjacentHTML("beforeend", E.chatPanel(state));
    document.querySelector("[data-chat-panel] input")?.focus();
  }

  const initialChat = new URLSearchParams(location.search).get("chat");
  if (initialChat && initialChat !== "closed") openChat(initialChat);

  document.addEventListener("click", (event) => {
    const target = event.target.closest("button, a, [data-go]");
    if (!target) return;
    if (target.dataset.go) {
      window.location.href = target.dataset.go;
      return;
    }

    const action = target.dataset.action;
    if (action === "theme") window.EldawodyTheme.toggle();
    if (action === "open-mobile-menu") {
      E.openOverlay(E.mobileMenu(active), "bottom-sheet", "قائمة الموقع");
      window.EldawodyTheme.apply(document.documentElement.dataset.theme, false);
    }
    if (action === "wishlist") toggleWishlist(target);
    if (action === "quick-add") addToCart(target.dataset.product);
    if (action === "quick-select") openQuickSelect(target.dataset.product);
    if (action === "quick-add-size") {
      const selected = document.querySelector("[data-quick-size][aria-pressed='true']");
      const error = document.querySelector("[data-quick-error]");
      if (!selected) {
        if (error) error.hidden = false;
        document.querySelector("[data-quick-size]:not(:disabled)")?.focus();
      } else {
        target.classList.add("is-loading");
        target.disabled = true;
        window.setTimeout(() => {
          addToCart(target.dataset.product, selected.dataset.quickSize);
          E.closeOverlay();
        }, 320);
      }
    }
    if (action === "add-selected") {
      const selectedSize = document.querySelector(".size-option[aria-pressed='true']")?.dataset.size;
      const sizeError = document.querySelector("[data-size-error]");
      if (!selectedSize) {
        if (sizeError) sizeError.hidden = false;
        document.querySelector(".size-option")?.focus();
      } else {
        if (sizeError) sizeError.hidden = true;
        target.classList.add("is-loading");
        target.disabled = true;
        window.setTimeout(() => {
          addToCart(target.dataset.product, selectedSize, document.querySelector("[data-selected-color]")?.textContent, document.querySelector("[data-product-quantity]")?.value || 1);
          target.classList.remove("is-loading");
          target.classList.add("is-success");
          target.disabled = false;
          const label = target.querySelector(".button-label");
          if (label) label.textContent = "تمت الإضافة ✓";
          window.setTimeout(() => {
            target.classList.remove("is-success");
            if (label) label.textContent = "أضف إلى السلة";
          }, 1300);
        }, 320);
      }
    }
    if (action === "buy-now") {
      const selectedSize = document.querySelector(".size-option[aria-pressed='true']")?.dataset.size;
      const sizeError = document.querySelector("[data-size-error]");
      if (!selectedSize) {
        if (sizeError) sizeError.hidden = false;
        document.querySelector(".size-option:not(:disabled)")?.focus();
      } else {
        target.classList.add("is-loading");
        target.disabled = true;
        addToCart(target.dataset.product, selectedSize, document.querySelector("[data-selected-color]")?.textContent, document.querySelector("[data-product-quantity]")?.value || 1);
        window.setTimeout(() => { window.location.href = E.url("pages/checkout.html"); }, 260);
      }
    }
    if (action === "product-quantity") {
      const output = document.querySelector("[data-product-quantity]");
      if (output) output.value = Math.max(1, Math.min(9, Number(output.value || output.textContent) + Number(target.dataset.delta)));
    }
    if (action === "open-size-guide") {
      const productId = target.dataset.product;
      E.openOverlay(`<div class="modal__header"><strong>دليل المقاسات</strong><button class="icon-button" data-action="close-overlay" aria-label="إغلاق"><span class="material-symbols-outlined">close</span></button></div><div class="modal__body stack"><div class="size-guide-visual"><span class="material-symbols-outlined">straighten</span><h2>اعرف مقاسك بدقة</h2><p class="muted">قس طول القدم من نهاية الكعب حتى أطول إصبع، ثم استخدم أداة المقاس للحصول على اقتراح مناسب.</p></div><div class="size-guide-row"><span>25.5 سم</span><strong>EU 40</strong></div><div class="size-guide-row"><span>26 سم</span><strong>EU 41</strong></div><div class="size-guide-row"><span>26.5 سم</span><strong>EU 42</strong></div><div class="size-guide-row"><span>27 سم</span><strong>EU 43</strong></div><a class="button button--block" href="${E.url(`pages/size-finder.html?step=type&product=${productId}`)}">استخدم أداة معرفة المقاس</a></div>`, "bottom-sheet", "دليل المقاسات");
    }
    if (action === "open-lightbox") openLightbox();
    if (action === "lightbox-prev") {
      setGalleryImage(Number(E.galleryIndex || 0) - 1);
      const count = document.querySelector(".lightbox-toolbar > span");
      if (count) count.textContent = `${Number(E.galleryIndex || 0) + 1} / ${document.querySelectorAll("[data-gallery-image]").length}`;
    }
    if (action === "lightbox-next") {
      setGalleryImage(Number(E.galleryIndex || 0) + 1);
      const count = document.querySelector(".lightbox-toolbar > span");
      if (count) count.textContent = `${Number(E.galleryIndex || 0) + 1} / ${document.querySelectorAll("[data-gallery-image]").length}`;
    }
    if (action === "lightbox-zoom") document.querySelector("[data-lightbox-image]")?.classList.toggle("is-zoomed");
    if (action === "video-placeholder") E.showToast("فيديو المنتج سيكون متاحًا قريبًا.");
    if (action === "share-product") {
      const product = D.products.find((item) => item.id === target.dataset.product);
      const shareData = { title: product?.name || "Eldawody", text: "شاهد هذا الاختيار من Eldawody", url: location.href };
      if (navigator.share) navigator.share(shareData).catch(() => {});
      else navigator.clipboard?.writeText(location.href).then(() => E.showToast("تم نسخ رابط المنتج."));
    }
    if (action === "size-result-cart") addToCart(target.dataset.product, target.dataset.size);
    if (action === "cart-remove") updateCart(target.dataset.product, target.dataset.size, 0, true);
    if (action === "cart-qty") updateCart(target.dataset.product, target.dataset.size, target.dataset.delta);
    if (action === "promo") {
      const input = document.querySelector("#promo");
      const error = document.querySelector("[data-promo-error]");
      if (input?.value.trim().toUpperCase() === "NEW10") {
        E.setState("promo-active", true);
        E.showToast("تم تطبيق خصم NEW10.");
        window.setTimeout(() => window.location.reload(), 320);
      } else {
        E.setState("promo-active", false);
        if (error) error.hidden = false;
        input?.setAttribute("aria-invalid", "true");
        input?.focus();
      }
    }
    if (action === "copy-offer") {
      navigator.clipboard?.writeText("CLASSIC20");
      E.showToast("تم نسخ كود العرض.");
    }
    if (action === "delete-address") {
      target.closest(".address-card")?.remove();
      E.showToast("تم حذف العنوان من العرض التجريبي.");
    }
    if (action === "read-all") {
      document.querySelectorAll("[data-notifications] .notification-card").forEach((node) => {
        node.style.borderInlineStart = "";
      });
      E.showToast("تم تحديد الإشعارات كمقروءة.");
    }
    if (action === "faq-toggle") {
      const item = target.closest("[data-faq-item]");
      const answer = item?.querySelector(".faq-item__answer");
      const expanded = target.getAttribute("aria-expanded") === "true";
      target.setAttribute("aria-expanded", String(!expanded));
      if (answer) answer.hidden = expanded;
      const icon = target.querySelector("span");
      if (icon) icon.textContent = expanded ? "+" : "−";
    }
    if (action === "wishlist-select-size") {
      const product = D.products.find((item) => item.id === target.dataset.product);
      E.openOverlay(`<div class="modal__header"><strong>اختر المقاس</strong><button class="icon-button" data-action="close-overlay" aria-label="إغلاق">×</button></div><div class="modal__body stack"><p>${E.escape(product.name)}</p><div class="size-options">${product.sizes.map((size) => `<button class="size-option" data-wishlist-size="${size}" data-product="${product.id}" aria-pressed="false">${size}</button>`).join("")}</div><button class="button button--block" type="button" data-action="move-wishlist-cart" data-product="${product.id}">نقل إلى السلة</button></div>`, "bottom-sheet", "اختيار المقاس");
    }
    if (action === "move-wishlist-cart") {
      const size = document.querySelector("[data-wishlist-size][aria-pressed='true']")?.dataset.wishlistSize;
      if (!size) {
        E.showToast("اختر المقاس أولًا.");
      } else {
        addToCart(target.dataset.product, size);
        E.setState("wishlist", E.getWishlist().filter((id) => id !== target.dataset.product));
        document.querySelector(`[data-action="wishlist-select-size"][data-product="${CSS.escape(target.dataset.product)}"]`)?.closest(".product-card")?.remove();
        E.closeOverlay();
        E.showToast("تم نقل المنتج إلى السلة.");
      }
    }
    if (action === "open-filters") {
      E.openOverlay(`<div class="modal__header"><strong>الفلاتر</strong><button class="icon-button" data-action="close-overlay" aria-label="إغلاق">×</button></div><div class="modal__body stack">${E.filters()}</div>`, "bottom-sheet", "فلاتر المنتجات");
    }
    if (action === "products-view") {
      document.querySelectorAll('[data-action="products-view"]').forEach((node) => {
        const selected = node === target;
        node.classList.toggle("is-active", selected);
        node.setAttribute("aria-pressed", String(selected));
      });
      document.querySelector("[data-products-grid]")?.classList.toggle("product-grid--compact", target.dataset.view === "compact");
      localStorage.setItem("eldawody-products-view", target.dataset.view);
    }
    if (action === "remove-filter") {
      const type = target.dataset.filterType;
      const value = target.dataset.filterValue;
      if (type === "category") {
        document.querySelectorAll("[data-category-filter]").forEach((node) => node.classList.toggle("is-active", !node.dataset.categoryFilter));
      }
      if (type === "category-check") document.querySelectorAll(`input[name="category"][value="${CSS.escape(value)}"]`).forEach((input) => { input.checked = false; });
      if (type === "size") document.querySelectorAll(`input[name="filter-size"][value="${CSS.escape(value)}"]`).forEach((input) => { input.checked = false; });
      if (type === "price") document.querySelectorAll('input[name="price"]').forEach((input) => { input.checked = input.value === "all"; });
      if (type === "availability") document.querySelectorAll('input[name="availability"]').forEach((input) => { input.checked = false; });
      applyProductFilters();
    }
    if (action === "apply-filters") applyProductFilters();
    if (action === "clear-filters") {
      document.querySelectorAll(".filters-panel input, [data-overlay-panel] input").forEach((input) => { input.checked = false; });
      document.querySelectorAll('input[name="price"][value="all"]').forEach((input) => { input.checked = true; });
      document.querySelectorAll("[data-category-filter]").forEach((node, index) => node.classList.toggle("is-active", index === 0));
      applyProductFilters("");
    }
    if (action === "clear-search-history") {
      localStorage.removeItem("eldawody-search-history");
      renderSearchHistory();
      E.showToast("تم مسح سجل البحث.");
    }
    if (action === "close-overlay") E.closeOverlay();
    if (action === "open-chat") openChat("welcome");
    if (action === "close-chat") document.querySelector("[data-chat-panel]")?.remove();
    if (action === "submit-rating") {
      E.showToast("شكرًا لتقييمك.");
      document.querySelector("[data-chat-panel]")?.remove();
    }
    if (action === "system-retry") {
      const url = new URL(location.href);
      url.searchParams.delete("system");
      window.location.href = url.toString();
    }

    if (target.matches("[data-category-filter]")) {
      document.querySelectorAll("[data-category-filter]").forEach((node) => node.classList.remove("is-active"));
      target.classList.add("is-active");
      applyProductFilters(target.dataset.categoryFilter);
    }
    if (target.matches("[data-search-term]")) {
      const input = document.querySelector("[data-search-input]");
      if (input) input.value = target.dataset.searchTerm;
      search(target.dataset.searchTerm, { commit: true });
    }
    if (target.matches("[data-gallery-image]")) {
      setGalleryImage(target.dataset.galleryIndex);
    }
    if (target.matches("[data-color]")) {
      document.querySelectorAll("[data-color]").forEach((node) => node.setAttribute("aria-pressed", String(node === target)));
      const label = document.querySelector("[data-selected-color]");
      if (label) label.textContent = target.dataset.color;
    }
    if (target.matches("[data-size]")) {
      if (target.disabled) {
        E.showToast(`المقاس ${target.dataset.size} غير متاح حاليًا.`);
        return;
      }
      document.querySelectorAll("[data-size]").forEach((node) => node.setAttribute("aria-pressed", String(node === target)));
      const sizeError = document.querySelector("[data-size-error]");
      if (sizeError) sizeError.hidden = true;
    }
    if (target.matches("[data-wishlist-size]")) {
      document.querySelectorAll("[data-wishlist-size]").forEach((node) => node.setAttribute("aria-pressed", String(node === target)));
    }
    if (target.matches("[data-quick-size]")) {
      document.querySelectorAll("[data-quick-size]").forEach((node) => node.setAttribute("aria-pressed", String(node === target)));
      const error = document.querySelector("[data-quick-error]");
      if (error) error.hidden = true;
    }
    if (target.matches("[data-finder-type]")) {
      document.querySelectorAll("[data-finder-type]").forEach((node) => node.setAttribute("aria-pressed", String(node === target)));
    }
    if (target.matches(".chip[aria-pressed]") && !target.dataset.categoryFilter) {
      const row = target.closest(".chip-row");
      row?.querySelectorAll(".chip").forEach((node) => node.setAttribute("aria-pressed", String(node === target)));
    }
    if (target.dataset.chatState) {
      const body = document.querySelector("[data-chat-body]");
      if (body) body.innerHTML = E.chatState(target.dataset.chatState);
    }
    if (target.dataset.chatCategory) {
      E.chatContext = { ...(E.chatContext || {}), category: target.dataset.chatCategory, productId: null };
      const body = document.querySelector("[data-chat-body]");
      if (body) body.innerHTML = E.chatState("recommendations");
    }
    if (target.dataset.chatProduct) {
      E.chatContext = { ...(E.chatContext || {}), productId: target.dataset.chatProduct };
      const body = document.querySelector("[data-chat-body]");
      if (body) body.innerHTML = E.chatState("size");
    }
    if (target.dataset.chatSize) {
      const chatProduct = target.dataset.product || E.chatContext?.productId || "black-sneaker";
      addToCart(chatProduct, target.dataset.chatSize, D.products.find((item) => item.id === chatProduct)?.colors?.[0] || "أسود");
      const body = document.querySelector("[data-chat-body]");
      if (body) body.innerHTML = E.chatState("added");
    }
  });

  document.addEventListener("input", (event) => {
    if (event.target.matches("[data-search-input]")) search(event.target.value);
    if (event.target.closest("[data-checkout-form]")) {
      event.target.setAttribute("aria-invalid", String(!event.target.checkValidity()));
      const draft = E.getState("checkout-draft", {});
      if (event.target.name) {
        draft[event.target.name] = event.target.value;
        E.setState("checkout-draft", draft);
      }
    }
    if (event.target.matches("[data-faq-search]")) {
      const query = event.target.value.trim().toLowerCase();
      document.querySelectorAll("[data-faq-item]").forEach((item) => {
        item.hidden = query && !item.textContent.toLowerCase().includes(query);
      });
    }
  });

  document.addEventListener("change", (event) => {
    if (event.target.matches("[data-sort-products]")) applyProductFilters();
  });

  document.addEventListener("submit", (event) => {
    if (event.target.matches("[data-search-form]")) {
      event.preventDefault();
      search(event.target.elements.q.value, { commit: true });
      document.querySelector("[data-search-results]")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      return;
    }
    if (event.target.matches("[data-delivery-estimator]")) {
      event.preventDefault();
      const estimates = {
        delta: "التوصيل المتوقع خلال 2–3 أيام عمل.",
        cairo: "التوصيل المتوقع خلال 2–4 أيام عمل.",
        upper: "التوصيل المتوقع خلال 4–6 أيام عمل.",
        coast: "التوصيل المتوقع خلال 3–5 أيام عمل."
      };
      const result = event.target.querySelector("[data-delivery-result]");
      if (result) {
        result.textContent = estimates[event.target.elements.area.value];
        result.classList.add("is-ready");
      }
      return;
    }
    if (event.target.matches("[data-auth-form]")) {
      event.preventDefault();
      if (!event.target.reportValidity()) return;
      const submit = event.target.querySelector('button[type="submit"]');
      submit?.classList.add("is-loading");
      window.setTimeout(() => {
        window.location.href = E.url(event.target.dataset.next);
      }, 420);
      return;
    }
    if (event.target.matches("[data-local-form]")) {
      event.preventDefault();
      if (!event.target.reportValidity()) return;
      E.showToast(event.target.dataset.success || "تم الحفظ بنجاح.");
      return;
    }
    if (event.target.matches("[data-checkout-form]")) {
      event.preventDefault();
      const fields = [...event.target.elements].filter((field) => field.matches?.("input, select, textarea"));
      fields.forEach((field) => field.setAttribute("aria-invalid", String(!field.checkValidity())));
      if (!event.target.checkValidity()) {
        event.target.querySelector(":invalid")?.focus();
        E.showToast("راجع الحقول المطلوبة قبل المتابعة.");
        return;
      }
      const draft = E.getState("checkout-draft", {});
      new FormData(event.target).forEach((value, key) => { draft[key] = value; });
      E.setState("checkout-draft", draft);
      const submit = event.target.querySelector('button[type="submit"]');
      submit?.classList.add("is-loading");
      submit?.setAttribute("aria-busy", "true");
      submit.disabled = true;
      window.setTimeout(() => {
        window.location.href = E.url(event.target.dataset.next);
      }, 420);
      return;
    }
    if (event.target.matches("[data-track-form]")) {
      event.preventDefault();
      const result = document.querySelector("[data-tracking-result]");
      if (result) result.scrollIntoView({ behavior: "smooth", block: "start" });
      E.showToast("تم تحديث حالة الطلب.");
      return;
    }
    if (event.target.matches("[data-chat-track-form]")) {
      event.preventDefault();
      if (!event.target.reportValidity()) return;
      const order = event.target.elements.order.value.trim();
      window.location.href = E.url(`pages/track-order.html?order=${encodeURIComponent(order)}`);
      return;
    }
    if (event.target.matches("[data-chat-form]")) {
      event.preventDefault();
      const input = event.target.elements.message;
      const body = document.querySelector("[data-chat-body]");
      if (input.value.trim() && body) {
        const message = input.value.trim();
        body.insertAdjacentHTML("beforeend", `<div class="message message--user">${E.escape(input.value)}</div><div class="typing-indicator" aria-label="مساعد Eldawody يكتب"><span></span><span></span><span></span></div>`);
        input.value = "";
        body.scrollTop = body.scrollHeight;
        window.setTimeout(() => {
          body.querySelector(".typing-indicator")?.remove();
          const intent = /مقاس|قياس/.test(message) ? "size" : /طلب|تتبع|شحن/.test(message) ? "tracking" : /حذاء|كلاسيك|رياضي|كاجوال|لوفر|رشح/.test(message) ? "preferences" : "unknown";
          body.insertAdjacentHTML("beforeend", E.chatState(intent));
          body.scrollTop = body.scrollHeight;
        }, 620);
      }
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.target.matches("[data-search-input]")) {
      event.preventDefault();
      search(event.target.value, { commit: true });
      document.querySelector("[data-search-results]")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      return;
    }
    if (event.key === "Escape") {
      E.closeOverlay();
      document.querySelector("[data-chat-panel]")?.remove();
    }
    if (event.key === "ArrowLeft" && document.querySelector("[data-lightbox-image]")) setGalleryImage(Number(E.galleryIndex || 0) + 1);
    if (event.key === "ArrowRight" && document.querySelector("[data-lightbox-image]")) setGalleryImage(Number(E.galleryIndex || 0) - 1);
    if (event.key === "Tab") {
      const panel = document.querySelector("[data-overlay-panel]");
      if (!panel) return;
      const focusable = [...panel.querySelectorAll('a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])')];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  function initImageLoading() {
    document.querySelectorAll(".image-loading img").forEach((image) => {
      const done = () => image.closest(".image-loading")?.classList.add("is-loaded");
      if (image.complete) done();
      else image.addEventListener("load", done, { once: true });
    });
  }

  function initScrollReveal() {
    if (document.querySelector("[data-home-page]")) return;
    const targets = document.querySelectorAll(".section, .product-card, .service-card, .category-card, .branch-card");
    if (!targets.length) return;
    document.documentElement.classList.add("motion-ready");
    targets.forEach((node, index) => {
      node.classList.add("reveal-item");
      node.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 55}ms`);
    });
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      targets.forEach((node) => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.08 });
    targets.forEach((node) => observer.observe(node));
  }

  function initHeaderMotion() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    let ticking = false;
    const update = () => {
      header.classList.toggle("is-compact", scrollY > 32);
      ticking = false;
    };
    addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }, { passive: true });
    update();
  }

  function initAnnouncementRotation() {
    const announcement = document.querySelector("[data-announcement-rotator]");
    const items = [...(announcement?.querySelectorAll("[data-announcement-item]") || [])];
    if (!announcement || items.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    announcement.dataset.rotatorReady = "true";
    let index = 0;
    let timer = null;
    let paused = false;
    const schedule = () => {
      window.clearTimeout(timer);
      if (paused || document.hidden) return;
      timer = window.setTimeout(showNext, 4600);
    };
    const showNext = () => {
      const current = items[index];
      current.classList.add("is-leaving");
      window.setTimeout(() => {
        current.hidden = true;
        current.classList.remove("is-leaving");
        index = (index + 1) % items.length;
        items[index].hidden = false;
        schedule();
      }, 240);
    };
    const pause = () => {
      paused = true;
      window.clearTimeout(timer);
    };
    const resume = () => {
      paused = false;
      schedule();
    };
    announcement.addEventListener("pointerenter", pause);
    announcement.addEventListener("pointerleave", resume);
    announcement.addEventListener("focusin", pause);
    announcement.addEventListener("focusout", resume);
    document.addEventListener("visibilitychange", schedule);
    window.addEventListener("pagehide", () => window.clearTimeout(timer), { once: true });
    schedule();
  }

  function initGallerySwipe() {
    const stage = document.querySelector(".product-gallery__main");
    if (!stage) return;
    let startX = 0;
    stage.addEventListener("pointerdown", (event) => { startX = event.clientX; }, { passive: true });
    stage.addEventListener("pointerup", (event) => {
      const distance = event.clientX - startX;
      if (Math.abs(distance) < 45) return;
      setGalleryImage(Number(E.galleryIndex || 0) + (distance < 0 ? 1 : -1));
    }, { passive: true });
  }

  function initCommerceState() {
    if (page === "products") {
      const params = new URLSearchParams(location.search);
      const categories = (params.get("categories") || "").split(",").filter(Boolean);
      const sizes = (params.get("sizes") || "").split(",").filter(Boolean);
      categories.forEach((value) => document.querySelectorAll(`input[name="category"][value="${CSS.escape(value)}"]`).forEach((input) => { input.checked = true; }));
      sizes.forEach((value) => document.querySelectorAll(`input[name="filter-size"][value="${CSS.escape(value)}"]`).forEach((input) => { input.checked = true; }));
      if (params.get("price")) document.querySelectorAll(`input[name="price"][value="${CSS.escape(params.get("price"))}"]`).forEach((input) => { input.checked = true; });
      if (params.get("stock") === "1") document.querySelectorAll('input[name="availability"]').forEach((input) => { input.checked = true; });
      const sort = document.querySelector("[data-sort-products]");
      if (sort && params.get("sort")) sort.value = params.get("sort");
      const savedView = localStorage.getItem("eldawody-products-view") || "grid";
      const viewButton = document.querySelector(`[data-action="products-view"][data-view="${savedView}"]`);
      viewButton?.click();
      applyProductFilters(params.get("category") || "");
    }
    if (page === "search") {
      renderSearchHistory();
      const query = new URLSearchParams(location.search).get("q") || "";
      if (query) search(query);
    }
    if (page === "product") {
      const productId = document.querySelector("[data-current-product]")?.dataset.currentProduct;
      if (productId) {
        const recent = E.getState("recent-products", []).filter((id) => id !== productId);
        E.setState("recent-products", [productId, ...recent].slice(0, 6));
      }
    }
  }

  initImageLoading();
  initScrollReveal();
  initHeaderMotion();
  initAnnouncementRotation();
  initGallerySwipe();
  initCommerceState();
  updateCounts();
  window.addEventListener("beforeunload", () => {
    if (splashTimer) window.clearTimeout(splashTimer);
    if (splashExitTimer) window.clearTimeout(splashExitTimer);
    if (splashCounterTimer) window.clearInterval(splashCounterTimer);
  });
})();
