(function () {
  const E = window.Eldawody;
  const D = window.EldawodyData;
  const R = window.PageRenderers = window.PageRenderers || {};

  function cartDetails() {
    const cart = E.getCart();
    return cart.map((item) => ({
      ...item,
      product: D.products.find((product) => product.id === item.productId)
    })).filter((item) => item.product);
  }

  function totals() {
    const items = cartDetails();
    const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const shipping = subtotal >= 2000 || !subtotal ? 0 : 50;
    const discount = subtotal && E.getState("promo-active", false) ? Math.round(subtotal * 0.1) : 0;
    return { subtotal, shipping, discount, total: subtotal + shipping - discount };
  }

  function summary() {
    const value = totals();
    return `<aside class="surface summary-card" aria-label="ملخص الطلب">
      <div class="summary-card__heading"><span class="material-symbols-outlined" aria-hidden="true">receipt_long</span><h2>ملخص الطلب</h2></div>
      <div class="summary-line"><span class="muted">المجموع الفرعي</span><span>${E.money(value.subtotal)}</span></div>
      <div class="summary-line"><span class="muted">الشحن</span><span>${value.shipping ? E.money(value.shipping) : "مجاني"}</span></div>
      ${value.discount ? `<div class="summary-line accent"><span>خصم NEW10</span><span>− ${E.money(value.discount)}</span></div>` : ""}
      <div class="divider"></div>
      <div class="summary-line summary-line--total"><strong>الإجمالي</strong><strong>${E.money(value.total)}</strong></div>
      <p class="summary-card__note"><span class="material-symbols-outlined" aria-hidden="true">lock</span> بياناتك محمية داخل تجربة الـFrontend، ولا تُرسل إلى خادم حاليًا.</p>
    </aside>`;
  }

  function cartItems(compact = false) {
    const items = cartDetails();
    if (!items.length) return `<div class="empty-state"><span class="empty-state__icon">🛒</span><h2>السلة فارغة</h2><p class="muted">أضف منتجًا لبدء طلبك.</p><a class="button" href="${E.url("pages/products.html")}">تسوق الآن</a></div>`;
    return `<div class="cart-list">${items.map((item) => `<article class="surface cart-item">
      <img src="${E.asset(item.product.image)}" alt="${item.product.name}">
      <div class="cart-item__content">
        <div class="split"><a href="${E.url(`pages/product.html?id=${item.product.id}`)}"><strong>${item.product.shortName}</strong></a>${compact ? "" : `<button class="icon-button" type="button" aria-label="حذف ${item.product.shortName}" data-action="cart-remove" data-product="${item.product.id}" data-size="${item.size}">×</button>`}</div>
        <span class="cart-item__meta">اللون: ${item.color} <i></i> المقاس: ${item.size}</span>
        <div class="split"><span class="price">${E.money(item.product.price * item.quantity)}</span>${compact ? `<span class="muted">الكمية: ${item.quantity}</span>` : `<div class="cart-quantity"><button class="icon-button" data-action="cart-qty" data-delta="-1" data-product="${item.product.id}" data-size="${item.size}" aria-label="تقليل الكمية">−</button><strong>${item.quantity}</strong><button class="icon-button" data-action="cart-qty" data-delta="1" data-product="${item.product.id}" data-size="${item.size}" aria-label="زيادة الكمية">+</button></div>`}</div>
      </div>
    </article>`).join("")}</div>`;
  }

  R.wishlist = function () {
    const ids = E.getWishlist();
    const products = ids.map((id) => D.products.find((product) => product.id === id)).filter(Boolean);
    return `<section class="section"><div class="container">
      <div class="page-heading"><span class="eyebrow">المحفوظات</span><h1>قائمة المفضلة</h1><p class="muted">احفظ المنتجات وارجع إليها وقت ما تحب.</p></div>
      ${products.length ? `<div class="product-grid">${products.map((product) => `<article class="product-card" data-product-id="${product.id}">
        <div class="product-card__badges">${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}</div>
        <button class="icon-button product-card__wish" type="button" aria-label="إزالة من المفضلة" aria-pressed="true" data-action="wishlist" data-product="${product.id}"><span class="material-symbols-outlined" aria-hidden="true">favorite</span></button>
        <a class="product-card__image-link" href="${E.url(`pages/product.html?id=${product.id}`)}"><img class="product-card__image product-card__image--primary" src="${E.asset(product.image)}" alt="${product.name}" loading="lazy" width="640" height="800">${product.gallery?.[1] ? `<img class="product-card__image product-card__image--alternate" src="${E.asset(product.gallery[1])}" alt="" loading="lazy" width="640" height="800">` : ""}</a>
        <div class="product-card__body"><div class="product-card__rating"><span aria-hidden="true">★</span> ${product.rating}</div><a class="product-card__title" href="${E.url(`pages/product.html?id=${product.id}`)}">${product.name}</a><span class="price">${E.money(product.price)}</span><div class="product-card__sizes">${product.sizes.slice(0, 5).map((size) => `<span>${size}</span>`).join("")}</div><p class="product-card__stock"><span class="status-dot"></span>${product.stock < 6 ? `متبقي ${product.stock} فقط` : "متوفر"}</p><button class="button product-card__action" type="button" data-action="wishlist-select-size" data-product="${product.id}">اختر المقاس وأضف للسلة</button></div>
      </article>`).join("")}</div>` : `<div class="empty-state"><span class="empty-state__icon">♡</span><h2>لا توجد منتجات محفوظة</h2><a class="button" href="${E.url("pages/products.html")}">اكتشف المنتجات</a></div>`}
    </div></section>`;
  };

  R.cart = function () {
    const value = totals();
    const remaining = Math.max(0, 2000 - value.subtotal);
    return `<section class="commerce-hero commerce-hero--cart"><div class="container commerce-hero__inner"><div><span class="eyebrow">طلبك خطوة بخطوة</span><h1>سلة التسوق</h1><p>راجع المقاس واللون قبل الانتقال لبيانات الاستلام.</p></div><span class="cart-hero-count">${cartDetails().length} اختيارات</span></div></section>
    <section class="section cart-page"><div class="container">
      ${value.subtotal ? `<div class="shipping-progress surface"><div class="split"><span><span class="material-symbols-outlined" aria-hidden="true">local_shipping</span>${remaining ? `متبقي ${E.money(remaining)} لشحن مجاني` : "حصلت على شحن مجاني"}</span><strong>${Math.min(100, Math.round(value.subtotal / 20))}%</strong></div><div class="progress"><div class="progress__bar" style="width:${Math.min(100, value.subtotal / 20)}%"></div></div></div>` : ""}
      <div class="checkout-layout"><div>${cartItems(false)}${value.subtotal ? `<div class="promo-card surface"><div><strong>لديك كود خصم؟</strong><span class="muted">سيتم التحقق منه داخل تجربة العرض الحالية.</span></div><div class="promo-card__form"><input class="input" id="promo" value="${E.getState("promo-active", false) ? "NEW10" : ""}" placeholder="أدخل الكود" aria-label="كود الخصم"><button class="button button--secondary" type="button" data-action="promo">تطبيق</button></div><p class="field-error" data-promo-error hidden>الكود غير صحيح. جرّب NEW10.</p></div><section class="section--tight cart-suggestions"><div class="section-title"><div><span class="eyebrow">اكمل اختيارك</span><h2>قد يعجبك أيضًا</h2></div></div><div class="product-grid">${D.products.slice(4, 6).map(E.productCard).join("")}</div></section>` : ""}</div><div class="cart-summary-column">${summary()}${value.subtotal ? `<a class="button button--block checkout-cta" href="${E.url("pages/checkout.html?step=customer")}">إتمام الطلب <span aria-hidden="true">←</span></a><div class="checkout-trust"><span><span class="material-symbols-outlined" aria-hidden="true">sync_alt</span> استبدال وفق السياسة</span><span><span class="material-symbols-outlined" aria-hidden="true">support_agent</span> مساعدة قبل التأكيد</span></div>` : ""}</div></div>
    </div></section>`;
  };

  R.checkout = function () {
    const params = new URLSearchParams(location.search);
    const step = params.get("step") || "customer";
    const draft = E.getState("checkout-draft", {});
    let form = "";
    if (step === "customer") {
      form = `<form class="surface checkout-form" data-checkout-form data-next="pages/checkout.html?step=delivery" data-checkout-step="customer" novalidate>
        <div class="checkout-form__heading"><div><span class="eyebrow">الخطوة الأولى</span><h1>بيانات التواصل</h1><p>سنستخدمها فقط لتأكيد الطلب والتواصل بخصوص التسليم.</p></div><a class="text-link" href="${E.url("pages/login.html?redirect=checkout")}">لديك حساب؟ سجل الدخول</a></div>
        <div class="form-grid"><div class="field field--full"><label for="full-name">الاسم بالكامل</label><input class="input" id="full-name" name="name" value="${E.escape(draft.name || D.currentUser.name)}" autocomplete="name" minlength="3" required><p class="field-error">اكتب الاسم بالكامل.</p></div>
        <div class="field"><label for="phone">رقم الهاتف</label><input class="input" id="phone" name="phone" value="${E.escape(draft.phone || D.currentUser.phone)}" inputmode="tel" autocomplete="tel" pattern="01[0125][0-9]{8}" required><p class="field-hint">رقم مصري مكوّن من 11 رقمًا.</p><p class="field-error">راجع رقم الهاتف المصري.</p></div>
        <div class="field"><label for="email">البريد الإلكتروني</label><input class="input" id="email" name="email" type="email" value="${E.escape(draft.email || D.currentUser.email)}" autocomplete="email" required><p class="field-error">اكتب بريدًا إلكترونيًا صحيحًا.</p></div></div>
        <label class="checkout-consent"><input type="checkbox" name="privacy" required checked><span>أوافق على استخدام بياناتي لإتمام الطلب وفق <a class="text-link" href="${E.url("pages/privacy.html")}">سياسة الخصوصية</a>.</span></label>
        <button class="button button--block checkout-next" type="submit">متابعة إلى طريقة الاستلام <span aria-hidden="true">←</span></button>
      </form>`;
    } else if (step === "delivery") {
      form = `<form class="surface checkout-form" data-checkout-form data-next="pages/checkout.html?step=payment" data-checkout-step="delivery" novalidate>
        <div class="checkout-form__heading"><div><span class="eyebrow">الاستلام</span><h1>التوصيل للمنزل</h1><p>أدخل عنوانًا واضحًا لتقليل وقت التواصل مع المندوب.</p></div></div>
        <nav class="fulfillment-tabs" aria-label="طريقة الاستلام"><a class="is-active" aria-current="page" href="${E.url("pages/checkout.html?step=delivery")}"><span class="material-symbols-outlined" aria-hidden="true">local_shipping</span>توصيل للمنزل</a><a href="${E.url("pages/checkout.html?step=pickup")}"><span class="material-symbols-outlined" aria-hidden="true">storefront</span>استلام من الفرع</a></nav>
        <div class="form-grid"><div class="field"><label for="governorate">المحافظة</label><select class="select" id="governorate" name="governorate" required><option${draft.governorate === "كفر الشيخ" ? " selected" : ""}>كفر الشيخ</option><option${draft.governorate === "القاهرة" ? " selected" : ""}>القاهرة</option><option${draft.governorate === "الإسكندرية" ? " selected" : ""}>الإسكندرية</option></select></div>
        <div class="field"><label for="city">المدينة</label><input class="input" id="city" name="city" value="${E.escape(draft.city || "دسوق")}" required><p class="field-error">اكتب اسم المدينة.</p></div>
        <div class="field field--full"><label for="address">العنوان بالتفصيل</label><input class="input" id="address" name="address" value="${E.escape(draft.address || "")}" placeholder="اسم الشارع وأقرب علامة مميزة" minlength="8" required><p class="field-error">أضف عنوانًا أوضح من 8 أحرف على الأقل.</p></div>
        <div class="field"><label for="building">رقم المبنى</label><input class="input" id="building" name="building" value="${E.escape(draft.building || "")}" inputmode="numeric"></div><div class="field"><label for="floor">الدور</label><input class="input" id="floor" name="floor" value="${E.escape(draft.floor || "")}" inputmode="numeric"></div>
        <div class="field field--full"><label for="notes">ملاحظات للسائق <span class="muted">(اختياري)</span></label><textarea class="textarea" id="notes" name="notes" placeholder="علامة مميزة أو تعليمات إضافية">${E.escape(draft.notes || "")}</textarea></div></div>
        <div class="delivery-preview"><span class="material-symbols-outlined" aria-hidden="true">calendar_month</span><div><strong>موعد تقديري</strong><p>من 2 إلى 4 أيام عمل بعد تأكيد الطلب.</p></div></div>
        <button class="button button--block checkout-next" type="submit">متابعة إلى الدفع <span aria-hidden="true">←</span></button>
      </form>`;
    } else if (step === "pickup") {
      form = `<form class="surface checkout-form" data-checkout-form data-next="pages/checkout.html?step=payment" data-checkout-step="pickup" novalidate>
        <div class="checkout-form__heading"><div><span class="eyebrow">الاستلام</span><h1>اختر فرع الاستلام</h1><p>سنؤكد الجاهزية معك قبل الذهاب للفرع.</p></div></div>
        <nav class="fulfillment-tabs" aria-label="طريقة الاستلام"><a href="${E.url("pages/checkout.html?step=delivery")}"><span class="material-symbols-outlined" aria-hidden="true">local_shipping</span>توصيل للمنزل</a><a class="is-active" aria-current="page" href="${E.url("pages/checkout.html?step=pickup")}"><span class="material-symbols-outlined" aria-hidden="true">storefront</span>استلام من الفرع</a></nav>
        <div class="pickup-list">${D.branches.map((branch, index) => `<label class="pickup-option"><input type="radio" name="branch" value="${branch.id}" ${(draft.branch || D.branches[0].id) === branch.id ? "checked" : ""} required><span class="pickup-option__content"><span class="split"><strong>${branch.name}</strong><small>تأكيد الجاهزية مطلوب</small></span><span>${branch.address}</span><span class="muted">${branch.hours}</span><a class="text-link" href="tel:${branch.phone}">اتصل بالفرع</a></span></label>`).join("")}</div>
        <div class="map-placeholder" aria-label="موقع الفرع المختار"><span class="material-symbols-outlined" aria-hidden="true">location_on</span><span>ستظهر هنا إرشادات الوصول للفرع المختار دون تحميل خريطة خارجية ثقيلة.</span></div>
        <button class="button button--block checkout-next" type="submit">متابعة إلى الدفع <span aria-hidden="true">←</span></button>
      </form>`;
    } else {
      form = `<form class="surface checkout-form" data-checkout-form data-next="pages/order-success.html" data-checkout-step="payment" novalidate>
        <div class="checkout-form__heading"><div><span class="eyebrow">المراجعة الأخيرة</span><h1>الدفع وتأكيد الطلب</h1><p>راجع اختياراتك قبل التأكيد. لن تُحصّل أي دفعة إلكترونية في النسخة الحالية.</p></div></div>
        <fieldset class="payment-options"><legend class="visually-hidden">طريقة الدفع</legend><label><input type="radio" name="payment" value="cash" checked><span class="material-symbols-outlined" aria-hidden="true">payments</span><span><strong>الدفع عند الاستلام</strong><small>نقدًا عند وصول الطلب.</small></span></label><label class="is-disabled"><input type="radio" name="payment" value="card" disabled><span class="material-symbols-outlined" aria-hidden="true">credit_card</span><span><strong>بطاقة بنكية</strong><small>معاينة Frontend فقط — غير مفعلة.</small></span></label></fieldset>
        <div class="payment-demo-note"><span class="material-symbols-outlined" aria-hidden="true">info</span><span>الدفع الإلكتروني يحتاج Payment Gateway وBackend آمن قبل الإطلاق.</span></div>
        <div class="checkout-review"><div><span class="material-symbols-outlined" aria-hidden="true">${draft.branch ? "storefront" : "location_on"}</span><span><strong>${draft.branch ? "الاستلام من الفرع" : "عنوان الاستلام"}</strong><small>${draft.branch ? (D.branches.find((branch) => branch.id === draft.branch)?.name || "فرع Eldawody") : `${draft.name || D.currentUser.name} — ${draft.address || "يُستكمل قبل التأكيد"}`}</small></span></div><a class="text-link" href="${E.url(`pages/checkout.html?step=${draft.branch ? "pickup" : "delivery"}`)}">تعديل</a></div>
        <label class="checkout-consent"><input type="checkbox" name="terms" required><span>أوافق على <a class="text-link" href="${E.url("pages/terms.html")}">الشروط والأحكام</a> وسياسة الاستبدال.</span></label>
        <button class="button button--block checkout-next" type="submit">تأكيد الطلب — ${E.money(totals().total)}</button>
      </form>`;
    }
    return `<section class="checkout-page"><div class="container"><div class="checkout-page__top"><a class="checkout-back" href="${E.url(step === "customer" ? "pages/cart.html" : step === "payment" ? "pages/checkout.html?step=delivery" : "pages/checkout.html?step=customer")}"><span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span> رجوع</a><span>إتمام الطلب بأمان</span></div>${E.stepper(step)}<div class="checkout-layout"><div>${form}</div><div class="checkout-summary-column">${summary()}<details class="checkout-items" open><summary>منتجات الطلب <span>${cartDetails().length}</span></summary>${cartItems(true)}</details></div></div></div></section>`;
  };

  R.orderSuccess = function () {
    const value = totals();
    return `<section class="section"><div class="container"><article class="surface status-state" style="width:min(100%,720px);margin:auto"><span class="status-state__icon" style="background:var(--color-success-soft);color:var(--color-success)">✓</span><h1>تم استلام طلبك بنجاح</h1><p class="muted">شكرًا لاختيارك Eldawody. أرسلنا تفاصيل الطلب إلى بريدك.</p><div class="surface stack" style="padding:20px;width:min(100%,520px)"><div class="summary-line"><span class="muted">رقم الطلب</span><strong>ED-10482</strong></div><div class="summary-line"><span class="muted">طريقة الاستلام</span><strong>توصيل للمنزل</strong></div><div class="summary-line"><span class="muted">الإجمالي</span><strong>${E.money(value.total || 5515)}</strong></div></div><div class="cluster"><a class="button" href="${E.url("pages/track-order.html?order=ED-10482")}">تتبع الطلب</a><a class="button button--secondary" href="${E.url("pages/home.html")}">العودة للتسوق</a></div></article></div></section>`;
  };

  R.trackOrder = function () {
    return `<section class="section"><div class="container">
      <div class="page-heading"><span class="eyebrow">حالة طلبك</span><h1>تتبع الطلب</h1><p class="muted">أدخل رقم الطلب والهاتف المستخدم عند الشراء.</p></div>
      <form class="surface cluster" style="padding:20px;margin-bottom:24px" data-track-form><input class="input" name="order" value="ED-10482" aria-label="رقم الطلب" style="flex:1"><input class="input" name="phone" value="${D.currentUser.phone}" aria-label="رقم الهاتف" style="flex:1"><button class="button" type="submit">تتبع</button></form>
      <div class="checkout-layout" data-tracking-result>
        <article class="surface stack" style="padding:24px"><div class="split"><div><span class="muted">رقم الطلب</span><h2>ED-10482</h2></div><span class="chip is-active">جاري التوصيل</span></div><div class="timeline"><div class="timeline__item is-done"><strong>تم استلام الطلب</strong><p class="muted">26 يوليو — 10:12 ص</p></div><div class="timeline__item is-done"><strong>جاري تجهيز الطلب</strong><p class="muted">26 يوليو — 1:40 م</p></div><div class="timeline__item is-done"><strong>خرج للتوصيل</strong><p class="muted">27 يوليو — 11:15 ص</p></div><div class="timeline__item"><strong>تم التسليم</strong><p class="muted">متوقع اليوم قبل 8 م</p></div></div><div class="surface stack" style="padding:16px;background:var(--color-success-soft)"><strong>موعد الوصول المتوقع</strong><span>اليوم بين 4 م و8 م</span></div></article>
        ${summary()}
      </div>
    </div></section>`;
  };
})();
