(function () {
  const E = window.Eldawody;
  const D = window.EldawodyData;
  const R = window.PageRenderers = window.PageRenderers || {};

  function authShell(kind, content) {
    return `<section class="auth-shell surface"><div class="auth-art"><img src="${E.asset(D.images.hero)}" alt="أحذية Eldawody داخل أجواء دافئة"></div><div class="auth-form"><a class="brand" href="${E.url("pages/home.html")}"><img class="brand-wordmark" src="${E.asset(D.images.wordmark)}" alt="Eldawody"></a>${content}</div></section>`;
  }

  function accountLayout(active, content) {
    return `<section class="section"><div class="container account-layout">${E.accountMenu(active)}<div>${content}</div></div></section>`;
  }

  R.login = function () {
    const redirect = new URLSearchParams(location.search).get("redirect");
    return authShell("login", `<div class="page-heading"><span class="eyebrow">مرحبًا بعودتك</span><h1>أهلًا بك من جديد</h1><p class="muted">سجل دخولك لمتابعة طلباتك ومقاساتك المفضلة.</p></div>
      <form class="stack" data-auth-form data-next="${redirect === "checkout" ? "pages/checkout.html?step=customer" : "pages/account.html"}">
        <div class="field"><label for="login-phone">رقم الهاتف</label><input class="input" id="login-phone" name="phone" value="${D.currentUser.phone}" inputmode="tel" autocomplete="tel" required></div>
        <div class="field"><div class="split"><label for="login-password">كلمة المرور</label><a class="accent" href="${E.url("pages/forgot-password.html")}">نسيت كلمة المرور؟</a></div><input class="input" id="login-password" name="password" type="password" value="password" autocomplete="current-password" required minlength="6"></div>
        <label class="filter-option"><input type="checkbox" checked> تذكرني</label>
        <button class="button button--block" type="submit">تسجيل الدخول</button>
        <a class="button button--secondary button--block" href="${E.url("pages/register.html")}">إنشاء حساب جديد</a>
        <a class="button button--ghost button--block" href="${E.url("pages/home.html")}">الاستمرار كزائر</a>
      </form>`);
  };

  R.register = function () {
    return authShell("register", `<div class="page-heading"><span class="eyebrow">حساب جديد</span><h1>أنشئ حسابك</h1><p class="muted">احفظ مقاسك وعناوينك وتابع طلباتك بسهولة.</p></div>
      <form class="stack" data-auth-form data-next="pages/account.html">
        <div class="field"><label for="reg-name">الاسم بالكامل</label><input class="input" id="reg-name" name="name" autocomplete="name" required></div>
        <div class="field"><label for="reg-phone">رقم الهاتف</label><input class="input" id="reg-phone" name="phone" inputmode="tel" autocomplete="tel" required></div>
        <div class="field"><label for="reg-email">البريد الإلكتروني</label><input class="input" id="reg-email" name="email" type="email" autocomplete="email" required></div>
        <div class="field"><label for="reg-password">كلمة المرور</label><input class="input" id="reg-password" name="password" type="password" minlength="8" autocomplete="new-password" required><small class="muted">8 أحرف على الأقل.</small></div>
        <label class="filter-option"><input type="checkbox" required> أوافق على الشروط وسياسة الخصوصية.</label>
        <button class="button button--block" type="submit">إنشاء الحساب</button>
        <p class="muted" style="text-align:center">لديك حساب؟ <a class="accent" href="${E.url("pages/login.html")}">سجل الدخول</a></p>
      </form>`);
  };

  R.forgotPassword = function () {
    return authShell("forgot", `<div class="page-heading"><span class="eyebrow">استعادة الحساب</span><h1>استعادة كلمة المرور</h1><p class="muted">اكتب رقم الموبايل المسجل وسنرسل لك رمز تحقق.</p></div>
      <form class="stack" data-auth-form data-next="pages/reset-password.html">
        <div class="field"><label for="forgot-phone">رقم الهاتف</label><input class="input" id="forgot-phone" name="phone" value="${D.currentUser.phone}" inputmode="tel" required></div>
        <button class="button button--block" type="submit">إرسال رمز التحقق</button>
        <a class="button button--ghost button--block" href="${E.url("pages/login.html")}">العودة لتسجيل الدخول</a>
      </form>`);
  };

  R.resetPassword = function () {
    return authShell("reset", `<div class="page-heading"><span class="eyebrow">رمز التحقق</span><h1>تحقق من رقمك</h1><p class="muted">أدخل الرمز المرسل إلى 010••••678.</p></div>
      <form class="stack" data-auth-form data-next="pages/login.html">
        <div class="otp-row" dir="ltr">${[4, 8, 1, 5, 9, 2].map((number, index) => `<input class="input" aria-label="الرقم ${index + 1}" value="${number}" inputmode="numeric" maxlength="1" required>`).join("")}</div>
        <div class="field"><label for="new-password">كلمة المرور الجديدة</label><input class="input" id="new-password" type="password" value="newpassword" minlength="8" required></div>
        <div class="field"><label for="confirm-password">تأكيد كلمة المرور</label><input class="input" id="confirm-password" type="password" value="newpassword" minlength="8" required></div>
        <button class="button button--block" type="submit">حفظ كلمة المرور الجديدة</button>
      </form>`);
  };

  R.account = function () {
    const order = D.orders[0];
    return accountLayout("account", `<div class="page-heading"><span class="eyebrow">حسابك</span><h1>أهلًا، ${D.currentUser.name.split(" ")[0]} 👋</h1><p class="muted">ملخص سريع لطلباتك وبياناتك المحفوظة.</p></div>
      <div class="stat-grid"><a class="surface stat-card" href="${E.url("pages/profile.html")}"><strong>${D.currentUser.savedSize}</strong><span class="muted">مقاسك المحفوظ EU</span></a><a class="surface stat-card" href="${E.url("pages/wishlist.html")}"><strong>${E.getWishlist().length}</strong><span class="muted">في المفضلة</span></a><a class="surface stat-card" href="${E.url("pages/orders.html")}"><strong>${D.orders.length}</strong><span class="muted">طلبات</span></a><a class="surface stat-card" href="${E.url("pages/addresses.html")}"><strong>2</strong><span class="muted">عناوين</span></a></div>
      <section class="section--tight"><div class="section-title"><h2>طلبك الحالي</h2><a class="accent" href="${E.url("pages/orders.html")}">كل الطلبات</a></div><article class="order-card"><div class="split"><div><span class="muted">طلب ${order.id}</span><h3>${order.status}</h3></div><span class="chip is-active">${order.status}</span></div><div class="cluster">${order.items.map((id) => { const product = D.products.find((item) => item.id === id); return `<img src="${E.asset(product.image)}" alt="${product.shortName}" style="width:72px;height:72px;object-fit:cover;border-radius:4px">`; }).join("")}</div><div class="split"><strong>${E.money(order.total)}</strong><a class="button button--secondary" href="${E.url(`pages/order-details.html?id=${order.id}`)}">عرض التفاصيل</a></div></article></section>
      <section class="surface stack" style="padding:24px"><div class="split"><div><strong>مقاسك المحفوظ</strong><p class="muted">استخدمه لتسريع اختيار المنتجات.</p></div><strong style="font-size:2rem">EU ${D.currentUser.savedSize}</strong></div><a class="button button--secondary" href="${E.url("pages/size-finder.html?step=type")}">تحديث المقاس</a></section>`);
  };

  R.profile = function () {
    return accountLayout("profile", `<div class="page-heading"><span class="eyebrow">بيانات الحساب</span><h1>بياناتي الشخصية</h1></div><form class="surface stack" style="padding:24px" data-local-form data-success="تم حفظ بياناتك."><div class="field"><label for="profile-name">الاسم</label><input class="input" id="profile-name" value="${D.currentUser.name}" required></div><div class="field"><label for="profile-phone">الهاتف</label><input class="input" id="profile-phone" value="${D.currentUser.phone}" required></div><div class="field"><label for="profile-email">البريد الإلكتروني</label><input class="input" id="profile-email" type="email" value="${D.currentUser.email}" required></div><button class="button" type="submit">حفظ التغييرات</button></form>
      <section class="surface stack" style="padding:24px;margin-top:24px"><div class="split"><div><h2 style="font-size:1.1rem">مقاسي المحفوظ</h2><p class="muted">يستخدم لترشيح المقاس المناسب.</p></div><strong style="font-size:2rem">EU 42</strong></div><a class="button button--secondary" href="${E.url("pages/size-finder.html?step=type")}">إعادة القياس</a></section>
      <section class="surface stack" style="padding:24px;margin-top:24px"><h2 style="font-size:1.1rem">تفضيلات التواصل</h2><label class="filter-option"><input type="checkbox" checked> تحديثات الطلبات</label><label class="filter-option"><input type="checkbox" checked> عروض وتشكيلات جديدة</label><label class="filter-option"><input type="checkbox"> رسائل SMS تسويقية</label></section>`);
  };

  R.addresses = function () {
    return accountLayout("addresses", `<div class="page-heading"><span class="eyebrow">العناوين</span><h1>العناوين المحفوظة</h1><p class="muted">اختر عنوانك الافتراضي لإتمام الطلب أسرع.</p></div><div class="stack"><article class="address-card"><div class="split"><strong>⌂ المنزل</strong><span class="chip is-active">الافتراضي</span></div><p>أحمد محمد — ${D.currentUser.phone}</p><p class="muted">شارع المركز، دسوق، كفر الشيخ</p><div class="cluster"><a class="button button--secondary" href="${E.url("pages/address-form.html?id=home")}">تعديل</a><button class="button button--ghost" data-action="delete-address">حذف</button></div></article><article class="address-card"><div class="split"><strong>▣ العمل</strong></div><p>أحمد محمد — ${D.currentUser.phone}</p><p class="muted">شارع الجيش، دسوق، كفر الشيخ</p><div class="cluster"><a class="button button--secondary" href="${E.url("pages/address-form.html?id=work")}">تعديل</a><button class="button button--ghost" data-action="delete-address">حذف</button></div></article></div><a class="button" style="margin-top:24px" href="${E.url("pages/address-form.html")}">+ إضافة عنوان جديد</a>`);
  };

  R.addressForm = function () {
    const editing = new URLSearchParams(location.search).has("id");
    return accountLayout("addresses", `<div class="page-heading"><span class="eyebrow">العنوان</span><h1>${editing ? "تعديل العنوان" : "إضافة عنوان جديد"}</h1></div><form class="surface stack" style="padding:24px" data-auth-form data-next="pages/addresses.html"><fieldset class="field"><legend class="legend">نوع العنوان</legend><div class="chip-row"><button type="button" class="chip" aria-pressed="true">المنزل</button><button type="button" class="chip" aria-pressed="false">العمل</button><button type="button" class="chip" aria-pressed="false">آخر</button></div></fieldset><div class="field"><label for="address-name">اسم المستلم</label><input class="input" id="address-name" value="${D.currentUser.name}" required></div><div class="field"><label for="address-phone">رقم الهاتف</label><input class="input" id="address-phone" value="${D.currentUser.phone}" required></div><div class="field"><label for="address-governorate">المحافظة</label><select class="select" id="address-governorate"><option>كفر الشيخ</option><option>القاهرة</option></select></div><div class="field"><label for="address-city">المدينة</label><input class="input" id="address-city" value="دسوق" required></div><div class="field"><label for="address-street">الشارع والعلامة المميزة</label><textarea class="textarea" id="address-street" required>شارع المركز، بجوار الميدان</textarea></div><label class="filter-option"><input type="checkbox" checked> اجعله العنوان الافتراضي</label><button class="button" type="submit">حفظ العنوان</button></form>`);
  };

  R.orders = function () {
    return accountLayout("orders", `<div class="page-heading"><span class="eyebrow">سجل الشراء</span><h1>طلباتي</h1><p class="muted">تابع الطلبات الحالية والسابقة.</p></div><div class="chip-row" style="margin-bottom:20px"><button class="chip is-active">الكل</button><button class="chip">الحالية</button><button class="chip">تم التسليم</button></div><div class="stack">${D.orders.map((order) => `<article class="order-card"><div class="split"><div><strong>طلب ${order.id}</strong><p class="muted">${order.date}</p></div><span class="chip ${order.status === "جاري التوصيل" ? "is-active" : ""}">${order.status}</span></div><div class="cluster">${order.items.map((id) => { const product = D.products.find((item) => item.id === id); return `<img src="${E.asset(product.image)}" alt="${product.shortName}" style="width:74px;height:74px;object-fit:cover;border-radius:4px">`; }).join("")}</div><div class="split"><strong>${E.money(order.total)}</strong><a class="button button--secondary" href="${E.url(`pages/order-details.html?id=${order.id}`)}">تفاصيل الطلب</a></div></article>`).join("")}</div>`);
  };

  R.orderDetails = function () {
    const id = new URLSearchParams(location.search).get("id") || "ED-10361";
    const order = D.orders.find((item) => item.id === id) || D.orders[1];
    return accountLayout("orders", `<div class="page-heading"><span class="eyebrow">تفاصيل الطلب</span><h1>طلب ${order.id}</h1><p class="muted">${order.date}</p></div><div class="checkout-layout"><div class="stack"><article class="surface stack" style="padding:24px"><div class="split"><h2 style="font-size:1.1rem">حالة الطلب</h2><span class="chip is-active">${order.status}</span></div><div class="timeline"><div class="timeline__item is-done"><strong>تم استلام الطلب</strong></div><div class="timeline__item is-done"><strong>تم التجهيز</strong></div><div class="timeline__item is-done"><strong>${order.status}</strong></div><div class="timeline__item"><strong>تم الإغلاق</strong></div></div></article><article class="surface stack" style="padding:24px"><h2 style="font-size:1.1rem">المنتجات</h2>${order.items.map((id) => { const product = D.products.find((item) => item.id === id); return `<div class="cart-item"><img src="${E.asset(product.image)}" alt="${product.name}"><div class="stack"><strong>${product.shortName}</strong><span class="muted">المقاس 42</span><span class="price">${E.money(product.price)}</span></div></div>`; }).join("")}</article><div class="cluster"><a class="button" href="${E.url(`pages/return-request.html?order=${order.id}`)}">طلب استبدال أو استرجاع</a><a class="button button--secondary" href="${E.url("pages/contact.html")}">تحتاج مساعدة؟</a></div></div><aside class="surface summary-card"><h2 style="font-size:1.1rem">ملخص الدفع</h2><div class="summary-line"><span>الإجمالي</span><strong>${E.money(order.total)}</strong></div><div class="divider"></div><strong>عنوان التوصيل</strong><p class="muted">شارع المركز، دسوق، كفر الشيخ</p><strong>طريقة الدفع</strong><p class="muted">الدفع عند الاستلام</p></aside></div>`);
  };

  R.returnRequest = function () {
    return accountLayout("orders", `<div class="page-heading"><span class="eyebrow">خدمة ما بعد البيع</span><h1>طلب استبدال أو استرجاع</h1><p class="muted">للطلب ED-10361</p></div><form class="surface stack" style="padding:24px" data-auth-form data-next="pages/return-success.html"><div class="cart-item"><img src="${E.asset(D.products[2].image)}" alt="${D.products[2].name}"><div class="stack"><strong>${D.products[2].shortName}</strong><span class="muted">المقاس 42 — أسود</span></div></div><div class="field"><label for="return-type">نوع الطلب</label><select class="select" id="return-type"><option>استبدال المقاس</option><option>استرجاع المنتج</option></select></div><div class="field"><label for="return-reason">السبب</label><select class="select" id="return-reason"><option>المقاس غير مناسب</option><option>المنتج مختلف عن المتوقع</option><option>سبب آخر</option></select></div><fieldset class="field"><legend class="legend">المقاس المطلوب</legend><div class="size-options">${[41, 42, 43, 44].map((size) => `<button type="button" class="size-option" data-size="${size}" aria-pressed="${size === 43}">${size}</button>`).join("")}</div></fieldset><div class="field"><label for="return-notes">تفاصيل إضافية</label><textarea class="textarea" id="return-notes" placeholder="اشرح المشكلة باختصار"></textarea></div><label class="filter-option"><input type="checkbox" checked required> المنتج بحالته الأصلية ومعه العبوة.</label><button class="button" type="submit">مراجعة الطلب</button></form>`);
  };

  R.returnSuccess = function () {
    return accountLayout("orders", `<article class="surface status-state"><span class="status-state__icon" style="background:var(--color-success-soft);color:var(--color-success)">✓</span><h1>تم تقديم طلب الاستبدال بنجاح</h1><p class="muted">رقم الطلب EX-92804. سيتواصل معك فريق Eldawody خلال يوم عمل.</p><div class="timeline" style="width:min(100%,420px);text-align:start"><div class="timeline__item is-done"><strong>تم استلام الطلب</strong></div><div class="timeline__item"><strong>مراجعة الطلب</strong></div><div class="timeline__item"><strong>استلام المنتج</strong></div><div class="timeline__item"><strong>إرسال البديل</strong></div></div><div class="cluster"><a class="button" href="${E.url("pages/order-details.html?id=ED-10361")}">متابعة الطلب</a><a class="button button--secondary" href="${E.url("pages/account.html")}">العودة لحسابي</a></div></article>`);
  };

  R.notifications = function () {
    const items = [
      ["تحديث حالة الطلب", "طلبك ED-10482 خرج للتوصيل، ويمكنك متابعة المندوب.", "منذ 30 دقيقة"],
      ["تحديث طلب الاستبدال", "تمت الموافقة على طلب الاستبدال وسنتواصل لتحديد الموعد.", "منذ ساعة"],
      ["توفر منتج: مقاس 42", "اختيارك السابق متوفر الآن في فرع شارع المركز.", "أمس"],
      ["تشكيلة جديدة وعروض", "اكتشف الأحذية الصيفية مع خصم يصل إلى 20%.", "منذ 3 أيام"]
    ];
    return accountLayout("notifications", `<div class="page-heading"><span class="eyebrow">آخر المستجدات</span><div class="split"><h1>الإشعارات</h1><button class="button button--ghost" data-action="read-all">تحديد الكل كمقروء</button></div></div><div class="chip-row" style="margin-bottom:20px"><button type="button" class="chip" aria-pressed="true">الكل</button><button type="button" class="chip" aria-pressed="false">الطلبات</button><button type="button" class="chip" aria-pressed="false">المنتجات</button><button type="button" class="chip" aria-pressed="false">العروض</button></div><div class="stack" data-notifications>${items.map((item, index) => `<article class="notification-card" ${index < 2 ? 'style="border-inline-start:4px solid var(--color-accent)"' : ""}><div class="split"><strong>${item[0]}</strong><span class="muted">${item[2]}</span></div><p class="muted">${item[1]}</p></article>`).join("")}</div>`);
  };
})();
