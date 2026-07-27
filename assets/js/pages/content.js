(function () {
  const E = window.Eldawody;
  const D = window.EldawodyData;
  const R = window.PageRenderers = window.PageRenderers || {};

  const policyCopy = {
    shippingPolicy: {
      title: "سياسة الشحن",
      intro: "معلومات واضحة حول أوقات وتجهيز وتوصيل طلبات Eldawody.",
      sections: [
        ["أوقات الشحن والتوصيل", "يتم تجهيز الطلبات خلال يوم إلى يومي عمل. يستغرق التوصيل عادة من يومين إلى خمسة أيام عمل حسب المحافظة."],
        ["تكلفة الشحن", "تظهر التكلفة النهائية أثناء إتمام الطلب. الطلبات التي تتجاوز الحد الموضح في السلة تحصل على شحن مجاني."],
        ["تتبع الطلبات", "يمكنك متابعة الطلب باستخدام رقم الطلب والهاتف من صفحة تتبع الطلب، أو من حسابك."],
        ["التأخير أو تغيير الموعد", "قد تتغير المواعيد في المواسم أو الظروف الخارجة عن الإرادة، وسنرسل تحديثًا عند حدوث ذلك."]
      ]
    },
    returnPolicy: {
      title: "سياسة الاستبدال والاسترجاع",
      intro: "نريد أن يكون اختيار المقاس والتجربة مطمئنين وواضحين.",
      sections: [
        ["الشروط العامة", "يجب أن يكون المنتج بحالته الأصلية، غير مستخدم خارج المنزل، ومع العبوة وملحقاتها."],
        ["استبدال المقاس", "يمكن طلب مقاس بديل من خلال تفاصيل الطلب. يخضع التنفيذ لتوفر المقاس في المخزن أو الفروع."],
        ["الاسترجاع", "تتم مراجعة الطلب ثم التواصل لتحديد طريقة الاستلام وإعادة القيمة وفق وسيلة الدفع المستخدمة."],
        ["المنتجات المخفضة", "قد تختلف شروط بعض العروض ويظهر ذلك بوضوح داخل صفحة العرض والمنتج قبل الشراء."]
      ]
    },
    privacy: {
      title: "سياسة الخصوصية",
      intro: "نوضح هنا كيف نجمع بياناتك ونستخدمها لحماية تجربتك وإتمام طلبك.",
      sections: [
        ["جمع المعلومات", "نجمع بيانات الاتصال والعناوين ومعلومات الطلب اللازمة لإتمام الخدمة، ولا نخزن بيانات بطاقات دفع في هذا النموذج التجريبي."],
        ["استخدام المعلومات", "تستخدم البيانات لمعالجة الطلبات، الدعم، تحسين التجربة، وإرسال العروض فقط عند الموافقة."],
        ["ملفات تعريف الارتباط", "قد تستخدم تفضيلات محلية لحفظ الثيم والسلة والمفضلة على الجهاز."],
        ["أمن البيانات", "نطبق ضوابط وصول مناسبة عند ربط الموقع بخدمات Backend مستقبلًا."],
        ["حقوقك", "يمكنك طلب تحديث بياناتك أو حذفها أو إيقاف الرسائل التسويقية من خلال التواصل معنا."]
      ]
    },
    terms: {
      title: "الشروط والأحكام",
      intro: "يرجى قراءة هذه الشروط قبل استخدام الموقع أو إتمام الطلب.",
      sections: [
        ["مقدمة", "باستخدام الموقع توافق على هذه الشروط وسياسات الشحن والاستبدال والخصوصية."],
        ["الاستخدام المقبول", "لا يجوز إساءة استخدام الموقع أو محاولة التأثير على توافره أو بيانات الطلبات."],
        ["المنتجات والأسعار", "نسعى إلى دقة الصور والأوصاف والأسعار، وقد تحدث فروق بسيطة في الألوان حسب الشاشة والإضاءة."],
        ["تأكيد الطلب", "لا يصبح الطلب نهائيًا إلا بعد التأكيد والتواصل عند الحاجة. قد يتم إلغاؤه في حال عدم توفر المنتج."],
        ["الملكية الفكرية", "محتوى العلامة والصور والتصميمات مملوك لأصحابه ولا يجوز استخدامه دون إذن."],
        ["التواصل", "يمكنك الرجوع إلى صفحة التواصل لأي استفسار حول الشروط أو الطلبات."]
      ]
    }
  };

  function policyPage(key) {
    const copy = policyCopy[key];
    return `<section class="section"><div class="container"><div class="page-heading"><span class="eyebrow">مركز المساعدة</span><h1>${copy.title}</h1><p class="muted">${copy.intro}</p></div><div class="content-layout"><nav class="surface policy-nav" aria-label="محتويات الصفحة">${copy.sections.map((section, index) => `<a href="#policy-${index + 1}">${index + 1}. ${section[0]}</a>`).join("")}</nav><article class="policy-copy">${copy.sections.map((section, index) => `<section class="policy-section" id="policy-${index + 1}"><h2>${index + 1}. ${section[0]}</h2><p class="muted">${section[1]}</p></section>`).join("")}<section class="surface stack" style="padding:24px"><h2>تواصل معنا</h2><p class="muted">إذا كان لديك سؤال غير مغطى في هذه الصفحة، يسعدنا مساعدتك.</p><a class="button" href="${E.url("pages/contact.html")}">تواصل مع الدعم</a></section></article></div></div></section>`;
  }

  R.offers = function () {
    return `<section class="section"><div class="container"><div class="page-heading"><span class="eyebrow">لفترة محدودة</span><h1>العروض الحالية</h1><p class="muted">خصومات وتشكيلات مختارة من Eldawody.</p></div><a class="offer-card" href="${E.url("pages/offer.html")}"><div class="split"><div class="stack"><span class="chip is-active">خصم 20%</span><h2>المجموعة الكلاسيكية</h2><p class="muted">على مجموعة مختارة من الأحذية الجلد.</p></div><div class="cluster" dir="ltr"><strong>02</strong>:<strong>14</strong>:<strong>45</strong></div></div><span class="button">استعرض العرض</span></a><div class="section-title" style="margin-top:48px"><h2>منتجات العرض</h2></div><div class="product-grid">${D.products.slice(0, 4).map(E.productCard).join("")}</div></div></section>`;
  };

  R.offer = function () {
    const included = D.products.filter((item) => ["كلاسيك", "لوفر"].includes(item.category));
    return `<div class="offer-page" data-offer-page>
      <section class="offer-hero" aria-labelledby="offer-title" data-offer-hero>
        <picture class="offer-hero__picture">
          <source type="image/webp" srcset="${E.asset("assets/images/home-premium/hero-classic-768.webp")} 768w, ${E.asset("assets/images/home-premium/hero-classic-1536.webp")} 1536w" sizes="100vw">
          <img src="${E.asset("assets/images/home-premium/hero-classic.jpg")}" alt="حذاء رجالي كلاسيك بني ضمن عرض Eldawody" width="1536" height="1024" fetchpriority="high" decoding="async">
        </picture>
        <div class="offer-hero__overlay"></div>
        <span class="offer-hero__ghost" aria-hidden="true">20%</span>
        <div class="container offer-hero__content">
          <nav class="offer-breadcrumb offer-reveal" aria-label="مسار التنقل"><a href="${E.url("pages/offers.html")}">العروض</a><span aria-hidden="true">←</span><span aria-current="page">المجموعة الكلاسيكية</span></nav>
          <div class="offer-hero__copy">
            <span class="offer-kicker offer-reveal"><i aria-hidden="true"></i> عرض محدود على موديلات مختارة</span>
            <h1 id="offer-title" class="offer-reveal">تفاصيل أفخم.<br><em>سعر أخف.</em></h1>
            <p class="offer-reveal">خصم 20% على الأحذية الكلاسيك واللوفر المشمولة. انسخ الكود واستخدمه أثناء إتمام الطلب.</p>
            <div class="offer-hero__actions offer-reveal">
              <a class="button button--light button--arrow" href="#offer-products"><span>تسوّق منتجات العرض</span><span aria-hidden="true">↓</span></a>
              <button class="offer-code-button" type="button" data-action="copy-offer" data-offer-copy><span><small>كود العرض</small><strong>CLASSIC20</strong></span><span class="material-symbols-outlined" aria-hidden="true">content_copy</span></button>
            </div>
          </div>
          <div class="offer-countdown offer-reveal" data-offer-countdown data-seconds="226500" aria-label="الوقت المتبقي للعرض التجريبي">
            <span class="offer-countdown__label">ينتهي العرض خلال</span>
            <div><span><strong data-countdown-days>02</strong><small>يوم</small></span><i>:</i><span><strong data-countdown-hours>14</strong><small>ساعة</small></span><i>:</i><span><strong data-countdown-minutes>45</strong><small>دقيقة</small></span><i>:</i><span><strong data-countdown-seconds>00</strong><small>ثانية</small></span></div>
          </div>
        </div>
        <a class="offer-scroll-cue" href="#offer-products"><span>شاهد المنتجات</span><span class="material-symbols-outlined" aria-hidden="true">south</span></a>
      </section>

      <section class="offer-assurance" aria-label="مزايا العرض">
        <div class="container offer-assurance__grid">
          <div><span class="material-symbols-outlined" aria-hidden="true">sell</span><span><strong>خصم 20%</strong><small>على المنتجات المشمولة فقط</small></span></div>
          <div><span class="material-symbols-outlined" aria-hidden="true">straighten</span><span><strong>اختار مقاسك بثقة</strong><small>استخدم أداة معرفة المقاس</small></span></div>
          <div><span class="material-symbols-outlined" aria-hidden="true">sync_alt</span><span><strong>استبدال واضح</strong><small>وفق شروط العرض والسياسة</small></span></div>
        </div>
      </section>

      <section class="offer-section offer-products-section" id="offer-products" aria-labelledby="offer-products-title">
        <div class="container">
          <div class="offer-section__heading offer-reveal"><div><span class="eyebrow">الموديلات المشمولة</span><h2 id="offer-products-title">اختار خطوتك الجديدة</h2><p>الخصم يطبق باستخدام الكود على المنتجات الموضحة هنا.</p></div><span class="offer-products-count" data-offer-count>${included.length} منتج</span></div>
          <div class="offer-filters offer-reveal" role="group" aria-label="فلترة منتجات العرض">
            <button type="button" class="is-active" data-offer-filter="all" aria-pressed="true">الكل</button>
            <button type="button" data-offer-filter="كلاسيك" aria-pressed="false">كلاسيك</button>
            <button type="button" data-offer-filter="لوفر" aria-pressed="false">لوفر</button>
          </div>
          <div class="offer-product-grid" data-offer-products>
            ${included.map((product, index) => `<div class="offer-product-wrap offer-reveal" data-offer-category="${product.category}" style="--offer-index:${index}">${E.productCard(product)}</div>`).join("")}
          </div>
          <div class="offer-code-panel offer-reveal">
            <div><span class="eyebrow">جاهز للطلب؟</span><h3>الكود معك حتى Checkout</h3><p>انسخه الآن، ثم أضف المنتج والمقاس المناسب إلى السلة.</p></div>
            <div class="offer-code-panel__code"><span><small>كود الخصم</small><strong>CLASSIC20</strong></span><button class="button button--secondary" type="button" data-action="copy-offer" data-offer-copy>نسخ الكود</button></div>
          </div>
        </div>
      </section>

      <section class="offer-section offer-how" aria-labelledby="offer-how-title">
        <div class="container">
          <div class="offer-section__heading offer-reveal"><div><span class="eyebrow">ثلاث خطوات فقط</span><h2 id="offer-how-title">استفد من العرض بسهولة</h2></div></div>
          <ol class="offer-how__steps">
            <li class="offer-reveal"><span>01</span><div class="material-symbols-outlined" aria-hidden="true">content_copy</div><h3>انسخ الكود</h3><p>احتفظ بكود CLASSIC20 لاستخدامه أثناء الدفع.</p></li>
            <li class="offer-reveal"><span>02</span><div class="material-symbols-outlined" aria-hidden="true">checkroom</div><h3>اختار المنتج والمقاس</h3><p>راجع التفاصيل واستخدم أداة المقاس إذا كنت غير متأكد.</p></li>
            <li class="offer-reveal"><span>03</span><div class="material-symbols-outlined" aria-hidden="true">shopping_bag</div><h3>أكمل الطلب</h3><p>أدخل الكود في السلة قبل تأكيد Checkout.</p></li>
          </ol>
        </div>
      </section>

      <section class="offer-section offer-final">
        <div class="container offer-final__layout">
          <div class="offer-final__visual offer-reveal"><img src="${E.asset(D.images.productDetail)}" alt="تفاصيل جلد حذاء رجالي كلاسيك" width="800" height="900" loading="lazy" decoding="async"><span>تفاصيل تستحق<br>خطوتك القادمة</span></div>
          <div class="offer-final__content">
            <span class="eyebrow offer-reveal">قبل ما تطلب</span><h2 class="offer-reveal">راجع المقاس.<br>ثم اختار بثقة.</h2><p class="offer-reveal">دليل مبسط يساعدك على الوصول للمقاس الأقرب قبل إضافة المنتج للسلة.</p>
            <div class="cluster offer-reveal"><a class="button" href="${E.url("pages/size-finder.html?step=type&product=classic-oxford")}">اعرف مقاسك</a><button class="text-link" type="button" data-action="open-chat">اسأل مساعد Eldawody</button></div>
            <details class="offer-terms offer-reveal"><summary><span>شروط العرض</span><span class="material-symbols-outlined" aria-hidden="true">expand_more</span></summary><div><p>يسري الخصم على المنتجات الموضحة في هذه الصفحة، ويطبق باستخدام الكود قبل تأكيد الطلب. يخضع التنفيذ لتوفر المنتج والمقاس، وتطبق سياسة الاستبدال والاسترجاع المعلنة.</p><a class="text-link" href="${E.url("pages/return-policy.html")}">سياسة الاستبدال والاسترجاع</a></div></details>
          </div>
        </div>
      </section>
    </div>`;
  };

  R.branches = function () {
    return `<section class="section"><div class="container"><div class="page-heading"><span class="eyebrow">قريبون منك</span><h1>فروع Eldawody</h1><p class="muted">تعرف على التوفر وساعات العمل واختر الفرع الأنسب.</p></div><div class="branch-grid">${D.branches.map((branch) => `<article class="branch-card"><img src="${E.asset(branch.image)}" alt="${branch.name}"><div class="branch-card__body"><div class="split"><h2 style="font-size:1.25rem">${branch.name}</h2><span class="chip" style="color:var(--color-success)">مفتوح الآن</span></div><p class="muted">${branch.address}</p><div class="cluster"><a class="button" href="${E.url(`pages/branch.html?id=${branch.id}`)}">اعرض التفاصيل</a><a class="button button--secondary" href="tel:${branch.phone}">اتصال</a></div></div></article>`).join("")}</div><section class="service-grid" style="margin-top:40px"><article class="service-card"><span class="service-card__icon">⌖</span><h2 style="font-size:1rem">تحقق من التوفر</h2><p class="muted">اعرف المقاسات المتاحة قبل زيارة الفرع.</p></article><article class="service-card"><span class="service-card__icon">▣</span><h2 style="font-size:1rem">استلام من الفرع</h2><p class="muted">اختر الفرع أثناء Checkout واستلم طلبك.</p></article></section></div></section>`;
  };

  R.branch = function () {
    const id = new URLSearchParams(location.search).get("id") || "center";
    const branch = D.branches.find((item) => item.id === id) || D.branches[0];
    return `<section class="section"><div class="container"><nav class="muted" style="font-size:.78rem;margin-bottom:20px"><a href="${E.url("pages/branches.html")}">الفروع</a> / ${branch.name}</nav><div class="product-detail"><div class="stack"><img class="surface" src="${E.asset(branch.image)}" alt="${branch.name}" style="width:100%;aspect-ratio:16/9;object-fit:cover"><div class="map-placeholder">⌖ موقع ${branch.name}</div></div><div class="product-info"><div class="page-heading"><span class="eyebrow">فرع Eldawody</span><h1>${branch.name}</h1><p class="muted">${branch.address}</p></div><div class="surface stack" style="padding:20px"><div class="split"><span>الحالة</span><strong style="color:var(--color-success)">مفتوح الآن</strong></div><div class="split"><span>ساعات العمل</span><strong>${branch.hours}</strong></div><div class="split"><span>الهاتف</span><a class="accent" href="tel:${branch.phone}">${branch.phone}</a></div></div><div class="cluster"><a class="button" href="tel:${branch.phone}">اتصل الآن</a><a class="button button--secondary" href="${E.url("pages/checkout.html?step=pickup")}">استلام من هذا الفرع</a></div><div class="surface stack" style="padding:20px"><h2 style="font-size:1.1rem">خدمات الفرع</h2><p class="muted">تجربة المقاسات، استلام الطلبات، طلب الاستبدال، ومعرفة التوفر.</p></div></div></div><section class="section"><div class="section-title"><h2>متوفر في هذا الفرع</h2></div><div class="product-grid">${D.products.slice(id === "center" ? 0 : 2, id === "center" ? 4 : 6).map(E.productCard).join("")}</div></section></div></section>`;
  };

  R.contact = function () {
    return `<section class="section"><div class="container"><div class="page-heading"><span class="eyebrow">نحن هنا</span><h1>تواصل معنا</h1><p class="muted">اختر الطريقة المناسبة أو أرسل لنا رسالة.</p></div><div class="contact-layout"><div class="stack"><article class="service-card"><span class="service-card__icon">☏</span><h2 style="font-size:1rem">الهاتف</h2><a class="accent" href="tel:01299997018">01299997018</a></article><article class="service-card"><span class="service-card__icon">✉</span><h2 style="font-size:1rem">البريد</h2><a class="accent" href="mailto:support@eldawody.example">support@eldawody.example</a></article><article class="service-card"><span class="service-card__icon">◷</span><h2 style="font-size:1rem">مواعيد الدعم</h2><p class="muted">يوميًا من 10 ص إلى 10 م</p></article></div><form class="surface stack" style="padding:24px" data-local-form data-success="تم استلام رسالتك وسنتواصل معك قريبًا."><div class="field"><label for="contact-name">الاسم</label><input class="input" id="contact-name" value="${D.currentUser.name}" required></div><div class="field"><label for="contact-email">البريد الإلكتروني</label><input class="input" id="contact-email" type="email" value="${D.currentUser.email}" required></div><div class="field"><label for="contact-topic">الموضوع</label><select class="select" id="contact-topic"><option>استفسار عن منتج</option><option>طلب ومشكلة توصيل</option><option>استبدال أو استرجاع</option></select></div><div class="field"><label for="contact-message">رسالتك</label><textarea class="textarea" id="contact-message" required placeholder="اكتب تفاصيل سؤالك"></textarea></div><button class="button" type="submit">إرسال الرسالة</button></form></div></div></section>`;
  };

  R.about = function () {
    return `<section class="hero" style="min-height:520px"><img class="hero__image" src="${E.asset(D.images.hero)}" alt="رحلة صناعة أحذية Eldawody"><div class="container hero__content"><span class="eyebrow">قصتنا</span><h1>خطوتك تبدأ مع Eldawody</h1><p>نعمل على تقديم أحذية رجالية تجمع بين الخامة الجيدة، الشكل المتزن والراحة التي تعتمد عليها.</p><div class="cluster"><a class="button" href="${E.url("pages/products.html")}">تسوق المجموعة</a><a class="button button--secondary" style="color:#fff;border-color:#fff" href="${E.url("pages/branches.html")}">زيارة الفروع</a></div></div></section><section class="section"><div class="container stack" style="gap:48px"><article class="surface stack" style="padding:32px"><span class="eyebrow">مهمتنا</span><h2>حرفة تعرف قيمة التفاصيل</h2><p class="muted">نختار الخامات بعناية ونبني تجربة شراء واضحة من معرفة المقاس حتى خدمة ما بعد البيع.</p></article><div class="service-grid"><article class="service-card"><span class="service-card__icon">✦</span><h3>جودة مستمرة</h3><p class="muted">تفاصيل عملية وخامات مناسبة للاستخدام الحقيقي.</p></article><article class="service-card"><span class="service-card__icon">♙</span><h3>أسلوب رجالي</h3><p class="muted">تشكيلات كلاسيكية وكاجوال ورياضية متوازنة.</p></article><article class="service-card"><span class="service-card__icon">⌖</span><h3>خدمة قريبة</h3><p class="muted">فروع ودعم ومساعد يختصر عليك الاختيار.</p></article><article class="service-card"><span class="service-card__icon">↔</span><h3>تجربة مطمئنة</h3><p class="muted">سياسات واضحة للقياس والاستبدال والتتبع.</p></article></div></div></section>`;
  };

  R.faq = function () {
    const questions = [
      ["كيف أعرف المقاس المناسب؟", `استخدم <a class="accent" href="${E.url("pages/size-finder.html?step=type")}">مساعد المقاس</a> وأدخل طول القدم بالسنتيمتر.`],
      ["ما هي سياسة الاستبدال والاسترجاع؟", `يمكنك مراجعة التفاصيل في <a class="accent" href="${E.url("pages/return-policy.html")}">سياسة الاستبدال والاسترجاع</a>.`],
      ["كيف أتتبع طلبي؟", `افتح صفحة <a class="accent" href="${E.url("pages/track-order.html")}">تتبع الطلب</a> وأدخل رقم الطلب والهاتف.`],
      ["هل يتوفر الاستلام من الفرع؟", "نعم، اختر استلام من الفرع أثناء Checkout وحدد الفرع المناسب."],
      ["هل الصور مطابقة للمنتج؟", "نحرص على دقة الصور، وقد تختلف درجات اللون قليلًا حسب الشاشة والإضاءة."]
    ];
    return `<section class="section"><div class="container" style="max-width:900px"><div class="page-heading"><span class="eyebrow">المساعدة</span><h1>الأسئلة الشائعة</h1><p class="muted">إجابات سريعة على أكثر الأسئلة تكرارًا.</p></div><div class="search-box" style="margin-bottom:24px"><span class="search-box__icon">⌕</span><input class="input" placeholder="ابحث في الأسئلة" data-faq-search></div><div class="stack" data-faq-list>${questions.map((item, index) => `<article class="faq-item" data-faq-item><button type="button" aria-expanded="${index === 0}" data-action="faq-toggle"><strong>${item[0]}</strong><span aria-hidden="true">${index === 0 ? "−" : "+"}</span></button><div class="faq-item__answer" ${index === 0 ? "" : "hidden"}>${item[1]}</div></article>`).join("")}</div><section class="surface status-state" style="margin-top:32px;min-height:240px"><span class="status-state__icon">☏</span><h2>لم تجد إجابتك؟</h2><a class="button" href="${E.url("pages/contact.html")}">تواصل معنا</a></section></div></section>`;
  };

  R.shippingPolicy = () => policyPage("shippingPolicy");
  R.returnPolicy = () => policyPage("returnPolicy");
  R.privacy = () => policyPage("privacy");
  R.terms = () => policyPage("terms");
})();
