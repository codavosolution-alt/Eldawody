(function () {
  const E = window.Eldawody;
  const D = window.EldawodyData;
  const R = window.PageRenderers = window.PageRenderers || {};

  function heading(title, description, eyebrow = "") {
    return `<div class="page-heading">${eyebrow ? `<span class="eyebrow">${eyebrow}</span>` : ""}<h1>${title}</h1>${description ? `<p class="muted">${description}</p>` : ""}</div>`;
  }

  function premiumPicture(base, alt, className = "", priority = false) {
    const root = `assets/images/home-premium/${base}`;
    return `<picture class="${className}">
      <source type="image/webp" srcset="${E.asset(`${root}-768.webp`)} 768w, ${E.asset(`${root}-1536.webp`)} 1536w" sizes="(max-width: 768px) 100vw, 50vw">
      <img src="${E.asset(`${root}.jpg`)}" alt="${E.escape(alt)}" width="1536" height="1024" ${priority ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>
    </picture>`;
  }

  R.splash = function () {
    document.body.classList.remove("has-bottom-nav");
    return `<section class="splash" aria-label="شاشة البداية">
      <div class="splash__ambient splash__ambient--one" aria-hidden="true"></div>
      <div class="splash__ambient splash__ambient--two" aria-hidden="true"></div>
      <div class="splash__content">
        <h1 class="visually-hidden">Eldawody</h1>
        <div class="splash__brand" aria-hidden="true">
          <span class="splash__symbol-wrap"><img class="splash__symbol" src="${E.asset(D.images.symbol)}" alt=""></span>
          <span class="splash__wordmark" lang="en" dir="ltr">Eldawody</span>
        </div>
        <div class="splash__loader" role="status" aria-live="polite">
          <span class="splash__loading-copy">جاري تجهيز تجربتك</span>
          <span class="splash__progress" aria-hidden="true"><i></i></span>
          <span class="splash__counter" aria-hidden="true">02</span>
        </div>
      </div>
      <span class="splash__signature" lang="en" dir="ltr">MEN'S FOOTWEAR · EST. 1976</span>
    </section>`;
  };

  R.home = function () {
    const newest = D.products.slice(0, 6);
    const popular = [...D.products].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 5);
    const spotlight = D.products[0];
    const occasions = D.products.slice(0, 3);
    const styleCards = [
      { name: "رياضي", base: "hero-sport", className: "home-bento__card--hero", copy: "راحة مرنة وحضور خفيف طوال اليوم." },
      { name: "كلاسيك", base: "hero-classic", className: "home-bento__card--tall", copy: "تفاصيل هادئة للمكتب والمناسبات." },
      { name: "لوفر", base: "hero-loafer", className: "", copy: "اختيار سهل بين الرسمي والكاجوال." },
      { name: "كاجوال", base: "hero-casual", className: "home-bento__card--wide", copy: "مظهر مرتب لخطواتك اليومية." },
      { name: "صيفي", image: D.images.sandalBrown, className: "", copy: "خفة وتهوية للأيام الدافئة." },
      { name: "العروض", image: D.images.classicBlack, className: "home-bento__card--offer", copy: "موديلات مختارة بقيمة أفضل.", href: "pages/offers.html" }
    ];
    return `
      <div class="home-page" data-home-page>
      <section class="home-hero" data-home-hero aria-labelledby="home-hero-title">
        <div class="home-hero__media" data-home-hero-media>
          <picture>
            <source data-home-hero-source type="image/webp" srcset="${E.asset("assets/images/home-premium/hero-classic-768.webp")} 768w, ${E.asset("assets/images/home-premium/hero-classic-1536.webp")} 1536w" sizes="100vw">
            <img data-home-hero-image src="${E.asset("assets/images/home-premium/hero-classic.jpg")}" alt="حذاء رجالي كلاسيك بني في إضاءة استوديو فاخرة" width="1536" height="1024" fetchpriority="high" decoding="async">
          </picture>
        </div>
        <div class="home-hero__veil"></div>
        <div class="container home-hero__content">
          <div class="home-hero__copy">
            <span class="eyebrow home-reveal">تفاصيل تصنع الفرق</span>
            <h1 id="home-hero-title" class="home-reveal" data-home-hero-title>خطوتك تبدأ من هنا</h1>
            <p class="home-reveal" data-home-hero-copy>كلاسيك مصنوع لحضور هادئ وواثق، من أول اجتماع لآخر مناسبة.</p>
            <p class="home-hero__trust home-reveal"><span class="material-symbols-outlined" aria-hidden="true">verified</span>اختيار أسهل للمقاس واستبدال واضح</p>
            <div class="home-hero__actions home-reveal">
              <a class="button button--light button--arrow" href="${E.url("pages/products.html?category=كلاسيك")}" data-home-hero-link data-prefetch="viewport"><span>تسوّق أحدث الموديلات</span><span aria-hidden="true">←</span></a>
              <a class="button button--outline-light" href="${E.url("pages/size-finder.html?step=type")}">اعرف مقاسك</a>
            </div>
          </div>
          <div class="home-style-switcher home-reveal" role="tablist" aria-label="اختر أسلوب الحذاء">
            ${[
              ["classic", "كلاسيك", "خطوتك تبدأ من هنا", "كلاسيك مصنوع لحضور هادئ وواثق، من أول اجتماع لآخر مناسبة.", "كلاسيك", "hero-classic", "#b98453"],
              ["casual", "كاجوال", "أناقة تتحرك مع يومك", "راحة يومية بتفاصيل جلد هادئة، سهلة التنسيق في كل خروجة.", "كاجوال", "hero-casual", "#b77745"],
              ["sport", "رياضي", "خفيف على خطوتك", "تصميم مرن للحركة والمشاوير الطويلة دون التنازل عن الشكل.", "رياضي", "hero-sport", "#858b8b"],
              ["loafer", "لوفر", "اختيار سهل. حضور واضح.", "لوفر متوازن ينتقل معك من المكتب إلى المساء بسلاسة.", "لوفر", "hero-loafer", "#c29a67"]
            ].map(([id, label, title, copy, category, image, accent], index) => `<button type="button" role="tab" aria-selected="${index === 0}" data-home-hero-style="${id}" data-title="${title}" data-copy="${copy}" data-link="${E.url(`pages/products.html?category=${encodeURIComponent(category)}`)}" data-image="${E.asset(`assets/images/home-premium/${image}.jpg`)}" data-srcset="${E.asset(`assets/images/home-premium/${image}-768.webp`)} 768w, ${E.asset(`assets/images/home-premium/${image}-1536.webp`)} 1536w" data-alt="حذاء رجالي ${label} في تصوير استوديو فاخر" data-accent="${accent}">${label}</button>`).join("")}
          </div>
          <a class="home-scroll-cue" href="#quick-discovery"><span>اكتشف أكثر</span><span class="material-symbols-outlined" aria-hidden="true">south</span></a>
        </div>
      </section>
      <nav class="home-quick-nav" id="quick-discovery" aria-label="اكتشاف سريع">
        <div class="container home-quick-nav__track" data-home-quick-nav>
          <a class="is-active" href="#new-arrivals">وصل حديثًا</a>
          <a href="${E.url("pages/products.html?category=كلاسيك")}">كلاسيك</a>
          <a href="${E.url("pages/products.html?category=لوفر")}">لوفر</a>
          <a href="${E.url("pages/products.html?category=كاجوال")}">كاجوال</a>
          <a href="${E.url("pages/products.html?category=رياضي")}">رياضي</a>
          <a href="${E.url("pages/offers.html")}">عروض</a>
          <a href="${E.url("pages/size-finder.html?step=type")}">المتوفر بمقاسي</a>
        </div>
      </nav>

      <section class="home-section home-section--bento" id="styles" aria-labelledby="styles-title">
        <div class="container">
          <div class="home-section__heading home-reveal"><div><span class="eyebrow">تسوّق بطريقتك</span><h2 id="styles-title">اختر أسلوبك</h2></div><a class="text-link" href="${E.url("pages/categories.html")}">كل الأقسام <span aria-hidden="true">←</span></a></div>
          <div class="home-bento">
            ${styleCards.map((card, index) => `<a class="home-bento__card ${card.className} home-reveal" style="--reveal-index:${index}" href="${E.url(card.href || `pages/products.html?category=${encodeURIComponent(card.name)}`)}">
              ${card.base ? premiumPicture(card.base, `حذاء رجالي ${card.name}`, "home-bento__picture") : `<img src="${E.asset(card.image)}" alt="حذاء رجالي ${card.name}" width="720" height="900" loading="lazy" decoding="async">`}
              <span class="home-bento__shade"></span><span class="home-bento__content"><small>مجموعة ${card.name}</small><strong>${card.name}</strong><span>${card.copy}</span><b>اكتشف <i aria-hidden="true">←</i></b></span>
            </a>`).join("")}
          </div>
        </div>
      </section>

      <section class="home-section home-section--runway" id="new-arrivals" aria-labelledby="new-arrivals-title">
        <div class="container">
          <div class="home-section__heading home-reveal"><div><span class="eyebrow">الجديد أولًا</span><h2 id="new-arrivals-title">وصل حديثًا</h2><p>موديلات منتقاة بخامات وألوان سهلة التنسيق.</p></div><div class="home-runway__heading-actions"><a class="text-link" href="${E.url("pages/products.html")}">عرض الكل <span aria-hidden="true">←</span></a><div class="home-carousel-controls"><button class="icon-button" type="button" data-runway-prev aria-label="المنتجات السابقة"><span class="material-symbols-outlined">arrow_forward</span></button><button class="icon-button" type="button" data-runway-next aria-label="المنتجات التالية"><span class="material-symbols-outlined">arrow_back</span></button></div></div></div>
          <div class="home-runway" data-home-runway tabindex="0" aria-label="منتجات وصلت حديثًا">${newest.map(E.productCard).join("")}</div>
          <div class="home-carousel-progress" aria-hidden="true"><span data-runway-progress></span></div>
        </div>
      </section>

      <section class="home-section home-spotlight" aria-labelledby="spotlight-title" data-home-spotlight>
        <div class="container home-spotlight__layout">
          <div class="home-spotlight__visual home-reveal">
            <span class="eyebrow">تفاصيل أقرب</span>
            <img src="${E.asset(spotlight.gallery[0])}" alt="${E.escape(spotlight.name)}" width="900" height="1100" loading="lazy" decoding="async" data-spotlight-image>
            <span class="home-spotlight__index" aria-hidden="true">01 — 03</span>
          </div>
          <div class="home-spotlight__story">
            <div class="home-section__heading home-reveal"><div><span class="eyebrow">مختار من مجموعتنا</span><h2 id="spotlight-title">${spotlight.shortName}</h2></div></div>
            ${[
              ["التصميم", "خطوط نظيفة وتشطيب مدروس يجعل الحذاء واضحًا دون مبالغة.", spotlight.gallery[0]],
              ["الراحة", "بطانة مريحة وقَصّة قياسية للاستخدام الممتد خلال اليوم.", spotlight.gallery[1]],
              ["الاستخدام", "يتنقل بسهولة بين المكتب والمناسبات والإطلالة المسائية.", spotlight.gallery[2]]
            ].map(([title, copy, image], index) => `<article class="home-spotlight__step home-reveal ${index === 0 ? "is-active" : ""}" data-spotlight-step="${index}" data-image="${E.asset(image)}"><span>0${index + 1}</span><div><h3>${title}</h3><p>${copy}</p></div></article>`).join("")}
            <div class="home-spotlight__buy home-reveal"><strong>${E.money(spotlight.price)}</strong><span>المقاسات: ${spotlight.sizes.join("، ")}</span><a class="button button--arrow" href="${E.url(`pages/product.html?id=${spotlight.id}`)}"><span>شاهد التفاصيل</span><span aria-hidden="true">←</span></a></div>
          </div>
        </div>
      </section>

      <section class="home-section home-occasion" aria-labelledby="occasion-title">
        <div class="container">
          <div class="home-section__heading home-reveal"><div><span class="eyebrow">اختيارات عملية</span><h2 id="occasion-title">اختار حسب يومك</h2><p>ابدأ بالمناسبة، ونحن نقرّب لك الاختيارات المناسبة.</p></div></div>
          <div class="home-occasion__layout">
            <div class="home-occasion__editorial home-reveal">${premiumPicture("occasion-editorial", "تشكيلة أحذية رجالية للمكتب والخروجات والمناسبات", "home-occasion__picture")}<span>من المكتب<br>إلى نهاية اليوم</span></div>
            <div class="home-occasion__content">
              <div class="home-occasion__tabs home-reveal" role="tablist" aria-label="اختر المناسبة">
                ${[
                  ["office", "للشغل والمكتب", ["classic-oxford", "natural-loafer", "brown-boot"], "كلاسيك"],
                  ["outing", "للخروجات", ["tan-sneaker", "natural-loafer", "blue-slipon"], "كاجوال"],
                  ["events", "للمناسبات", ["classic-oxford", "natural-loafer", "brown-boot"], "كلاسيك"],
                  ["walking", "للمشي اليومي", ["black-sneaker", "white-runner", "tan-sneaker"], "رياضي"],
                  ["summer", "للصيف", ["summer-sandal", "blue-slipon", "natural-loafer"], "صيفي"]
                ].map(([id, label, ids, category], index) => `<button type="button" role="tab" aria-selected="${index === 0}" data-occasion="${id}" data-products="${ids.join(",")}" data-category="${category}">${label}</button>`).join("")}
              </div>
              <div class="home-occasion__products" data-occasion-products>${occasions.map(E.productCard).join("")}</div>
              <a class="text-link home-occasion__link" href="${E.url("pages/products.html?category=كلاسيك")}" data-occasion-link>شاهد اختيارات المناسبة <span aria-hidden="true">←</span></a>
            </div>
          </div>
        </div>
      </section>

      <section class="home-section home-bestsellers" id="bestsellers" aria-labelledby="bestsellers-title">
        <div class="container">
          <div class="home-section__heading home-reveal"><div><span class="eyebrow">اختيارات العملاء</span><h2 id="bestsellers-title">الأكثر طلبًا</h2><p>ترتيب تجريبي للعرض إلى حين ربط بيانات المبيعات.</p></div><a class="text-link" href="${E.url("pages/products.html")}">تصفّح المنتجات <span aria-hidden="true">←</span></a></div>
          <div class="home-bestsellers__grid">
            ${popular.map((product, index) => `<div class="${index === 0 ? "home-bestsellers__featured" : ""} home-reveal" style="--reveal-index:${index}">${E.productCard(product)}</div>`).join("")}
          </div>
        </div>
      </section>

      <section class="home-section home-size-finder" aria-labelledby="size-home-title">
        <div class="container home-size-finder__layout">
          <div class="home-size-finder__visual home-reveal">
            ${premiumPicture("size-guide-editorial", "قياس قدم بجوار حذاء رجالي لاختيار المقاس المناسب", "home-size-finder__picture")}
            <div class="home-measure-preview"><span class="home-measure-preview__line" aria-hidden="true"></span><span>طول القدم</span><strong>26.5 سم</strong><b>المقاس المقترح 42 EU</b></div>
          </div>
          <div class="home-size-finder__content">
            <span class="eyebrow home-reveal">مقاسك يفرق</span><h2 id="size-home-title" class="home-reveal">مقاسك الصح يبدأ من خطوة</h2><p class="home-reveal">ثلاث خطوات بسيطة تقرّب لك المقاس الأنسب قبل الطلب.</p>
            <ol class="home-size-steps">
              <li class="home-reveal"><span>1</span><div><strong>اختار نوع الحذاء</strong><small>لأن الـFit يختلف من تصميم لآخر.</small></div></li>
              <li class="home-reveal"><span>2</span><div><strong>قِس طول قدمك</strong><small>من الكعب حتى أطول إصبع.</small></div></li>
              <li class="home-reveal"><span>3</span><div><strong>استلم الاقتراح</strong><small>وراجع توفر المقاس قبل الإضافة.</small></div></li>
            </ol>
            <div class="cluster home-reveal"><a class="button button--arrow" href="${E.url("pages/size-finder.html?step=type")}"><span>اعرف مقاسك</span><span aria-hidden="true">←</span></a><button class="text-link" type="button" data-action="open-chat">اسأل مساعد Eldawody</button></div>
          </div>
        </div>
      </section>

      <section class="home-section home-benefits" aria-labelledby="benefits-title">
        <div class="container">
          <div class="home-section__heading home-reveal"><div><span class="eyebrow">تجربة أوضح</span><h2 id="benefits-title">من الاختيار حتى الاستلام</h2></div></div>
          <div class="home-benefits__grid">
            ${[
              ["local_shipping", "شحن لكل المحافظات", "توصيل ومتابعة لحالة الطلب."],
              ["sync_alt", "استبدال سهل", "سياسة واضحة تساعدك لو احتجت تغيّر المقاس."],
              ["shield_lock", "دفع آمن", "خيارات دفع واضحة أثناء إتمام الطلب."],
              ["chat", "دعم عبر WhatsApp", "تواصل مباشر مع خدمة العملاء."],
              ["storefront", "استلام من الفرع", "اختر الفرع الأنسب أثناء الشراء."],
              ["straighten", "مساعدة في المقاس", "أداة ومساعد لتقليل حيرة الاختيار."]
            ].map(([icon, title, copy], index) => `<article class="home-benefit home-reveal" style="--reveal-index:${index}"><span class="material-symbols-outlined" aria-hidden="true">${icon}</span><h3>${title}</h3><p>${copy}</p></article>`).join("")}
          </div>
        </div>
      </section>

      <section class="home-section home-reviews" aria-labelledby="reviews-home-title">
        <div class="container">
          <div class="home-section__heading home-reveal"><div><span class="eyebrow">تجربة العرض</span><h2 id="reviews-home-title">كلام العملاء يصنع الفرق</h2><p><b>محتوى تجريبي</b> إلى أن يتم ربط التقييمات الفعلية.</p></div><div class="home-carousel-controls"><button class="icon-button" type="button" data-review-prev aria-label="التقييم السابق"><span class="material-symbols-outlined">arrow_forward</span></button><button class="icon-button" type="button" data-review-next aria-label="التقييم التالي"><span class="material-symbols-outlined">arrow_back</span></button></div></div>
          <div class="home-reviews__track" data-home-reviews tabindex="0">
            ${[
              ["المقاس كان أوضح", "أداة المقاس سهّلت الاختيار، والخطوات في الطلب كانت بسيطة.", "عميل تجريبي 01", 5],
              ["تجربة مرتبة", "قدرت أقارن بين الموديلات وأرجع للمنتج من غير ما أضيع.", "عميل تجريبي 02", 5],
              ["خدمة الفرع مفيدة", "اختيار الاستلام من الفرع كان واضحًا وسريعًا في التجربة.", "عميل تجريبي 03", 4],
              ["الخامة باينة في الصور", "تفاصيل الصور ساعدتني أفهم شكل الحذاء قبل فتح الصفحة.", "عميل تجريبي 04", 5]
            ].map(([title, copy, name, rating]) => `<blockquote class="home-review home-reveal"><div class="stars" aria-label="${rating} من 5">${"★".repeat(rating)}${"☆".repeat(5 - rating)}</div><h3>${title}</h3><p>${copy}</p><footer>— ${name}</footer></blockquote>`).join("")}
          </div>
        </div>
      </section>

      <section class="home-section home-branches" aria-labelledby="branches-home-title">
        <div class="container">
          <div class="home-section__heading home-reveal"><div><span class="eyebrow">قريب منك</span><h2 id="branches-home-title">فروع Eldawody</h2><p>نفس بيانات الفروع الحالية في المشروع، دون إضافة مواقع جديدة.</p></div><a class="text-link" href="${E.url("pages/branches.html")}">كل الفروع <span aria-hidden="true">←</span></a></div>
          <div class="home-branches__grid">${D.branches.map((branch, index) => `<article class="home-branch home-reveal" style="--reveal-index:${index}"><img src="${E.asset(branch.image)}" alt="${E.escape(branch.name)}" width="800" height="520" loading="lazy" decoding="async"><div class="home-branch__body"><div><span class="home-branch__status"><i></i> مفتوح حسب المواعيد المعلنة</span><h3>${branch.name}</h3><p>${branch.address}</p><small>${branch.hours}</small></div><div class="home-branch__actions"><a href="tel:${branch.phone}" aria-label="اتصل بـ${branch.name}"><span class="material-symbols-outlined" aria-hidden="true">call</span>اتصال</a><a href="https://wa.me/2${branch.phone}" target="_blank" rel="noopener" aria-label="تواصل مع ${branch.name} عبر واتساب"><span class="material-symbols-outlined" aria-hidden="true">chat</span>WhatsApp</a><a href="${E.url(`pages/branch.html?id=${branch.id}`)}"><span class="material-symbols-outlined" aria-hidden="true">directions</span>الاتجاهات والتوفر</a></div><button class="text-link" type="button" data-preferred-branch="${branch.id}" aria-pressed="false">اختيار كفرع مفضل</button></div></article>`).join("")}</div>
        </div>
      </section>

      <section class="home-newsletter" aria-labelledby="newsletter-title">
        <div class="container home-newsletter__layout">
          <div class="home-newsletter__brand home-reveal"><span lang="en" dir="ltr">Eldawody</span><p>خطوتك، بأسلوبك.</p></div>
          <div class="home-newsletter__form-wrap home-reveal"><span class="eyebrow">ابقَ قريبًا من الجديد</span><h2 id="newsletter-title">اختيارات أقل. قرار أسهل.</h2><p>سجّل بريدك لتصلك التشكيلات والعروض عند توفر الربط الفعلي.</p><form data-home-newsletter novalidate><label class="visually-hidden" for="home-newsletter-email">البريد الإلكتروني</label><div><input class="input" id="home-newsletter-email" name="email" type="email" autocomplete="email" inputmode="email" placeholder="name@example.com" required><button class="button button--light" type="submit">اشترك الآن</button></div><small data-newsletter-message aria-live="polite">لن نرسل رسائل مزعجة. هذا نموذج Frontend تجريبي حاليًا.</small></form></div>
        </div>
      </section>
      <button class="home-back-top icon-button" type="button" aria-label="العودة إلى أعلى الصفحة" data-home-back-top><span class="material-symbols-outlined" aria-hidden="true">north</span></button>
      </div>`;
  };

  R.categories = function () {
    return `<section class="section"><div class="container">
      ${heading("تسوق حسب الفئة", "اختيارات متنوعة تناسب الشغل والمناسبات والحركة اليومية.", "الأقسام")}
      <div class="category-grid">${D.categories.map((category) => `<a class="category-card" href="${E.url(`pages/products.html?category=${encodeURIComponent(category.name)}`)}"><img src="${E.asset(category.image)}" alt="${category.name}"><strong>${category.name}</strong></a>`).join("")}</div>
    </div></section>`;
  };

  R.products = function () {
    const params = new URLSearchParams(location.search);
    const category = params.get("category");
    const initialProducts = category ? D.products.filter((product) => product.category === category) : D.products;
    return `<section class="commerce-hero"><div class="container commerce-hero__inner">
      <div>${heading(category ? `قسم ${E.escape(category)}` : "كل خطوة لها اختيار", "اكتشف المجموعة واختر حسب أسلوبك ومقاسك وميزانيتك.", "مجموعة Eldawody")}</div>
      <div class="commerce-hero__proof" aria-label="مزايا التسوق"><span><b>01</b> اختيار أسهل</span><span><b>02</b> مقاس أوضح</span><span><b>03</b> شراء أسرع</span></div>
    </div></section>
    <section class="section products-page"><div class="container">
      <div class="category-filter-strip" aria-label="تصفية حسب الفئة"><button class="chip ${category ? "" : "is-active"}" data-category-filter="">الكل</button>${D.categories.map((item) => `<button class="chip ${category === item.name ? "is-active" : ""}" data-category-filter="${item.name}">${item.name}</button>`).join("")}</div>
      <div class="products-layout">
        <aside class="surface filters-panel" aria-label="فلاتر المنتجات">${E.filters()}</aside>
        <div>
          <div class="toolbar">
            <button class="button button--secondary mobile-filter-button" type="button" data-action="open-filters"><span class="material-symbols-outlined" aria-hidden="true">tune</span> الفلاتر <span class="filter-count" data-filter-count hidden>0</span></button>
            <div class="toolbar__status"><strong data-result-count aria-live="polite">${initialProducts.length} منتجات</strong><span class="muted">نتائج مختارة من المجموعة</span></div>
            <div class="view-switcher" aria-label="طريقة عرض المنتجات">
              <button class="icon-button is-active" type="button" data-action="products-view" data-view="grid" aria-label="عرض شبكي" aria-pressed="true"><span class="material-symbols-outlined" aria-hidden="true">grid_view</span></button>
              <button class="icon-button" type="button" data-action="products-view" data-view="compact" aria-label="عرض مضغوط" aria-pressed="false"><span class="material-symbols-outlined" aria-hidden="true">view_agenda</span></button>
            </div>
            <select class="select" aria-label="ترتيب المنتجات" data-sort-products>
              <option value="recommended">الترتيب المقترح</option>
              <option value="rating">الأعلى تقييمًا</option>
              <option value="newest">الأحدث</option>
              <option value="price-asc">السعر: الأقل أولًا</option>
              <option value="price-desc">السعر: الأعلى أولًا</option>
            </select>
          </div>
          <div class="active-filters" data-active-filters hidden aria-label="الفلاتر المطبقة"></div>
          <div class="product-grid" data-products-grid aria-live="polite">${initialProducts.map(E.productCard).join("")}</div>
        </div>
      </div>
    </div></section>`;
  };

  R.search = function () {
    const params = new URLSearchParams(location.search);
    const query = params.get("q") || "";
    return `<section class="search-stage"><div class="container search-shell">
      ${heading("إيه الخطوة اللي بتدور عليها؟", "ابحث باسم الموديل أو الفئة، وسنقرب لك الاختيار المناسب.", "بحث ذكي")}
      <form class="search-box search-box--premium" role="search" data-search-form>
        <span class="material-symbols-outlined search-box__icon" aria-hidden="true">search</span>
        <input class="input" type="search" name="q" value="${E.escape(query)}" placeholder="مثال: حذاء كلاسيك مقاس 42" autocomplete="off" aria-controls="search-suggestions" data-search-input>
        <button class="button" type="submit">ابحث</button>
        <div class="search-suggestions surface" id="search-suggestions" data-search-suggestions hidden></div>
      </form>
      <div class="search-discovery"><span class="muted">اقتراحات سريعة:</span><div class="chip-row"><button class="chip" data-search-term="كلاسيك">كلاسيك</button><button class="chip" data-search-term="كاجوال">كاجوال</button><button class="chip" data-search-term="رياضي">رياضي</button><button class="chip" data-search-term="لوفر">لوفر</button></div></div>
      <section class="search-results" aria-live="polite"><div class="section-title"><div><span class="eyebrow">النتائج</span><h2 data-search-heading>${query ? `نتائج “${E.escape(query)}”` : "ابدأ بكلمة واحدة"}</h2></div><span class="muted" data-search-count>${query ? "جاري تجهيز النتائج…" : "سنقترح منتجات وفئات مناسبة"}</span></div><div class="product-grid" data-search-results></div></section>
      <section class="search-recents"><div class="split"><h2>بحثت مؤخرًا</h2><button class="text-link" type="button" data-action="clear-search-history">مسح السجل</button></div><div class="search-history" data-search-history></div></section>
      <section class="search-empty-discovery"><div class="section-title"><div><span class="eyebrow">ابدأ من هنا</span><h2>أكثر الفئات استكشافًا</h2></div></div><div class="category-grid">${D.categories.slice(0, 4).map((category) => `<a class="category-card" href="${E.url(`pages/products.html?category=${encodeURIComponent(category.name)}`)}"><img src="${E.asset(category.image)}" alt=""><strong>${category.name}</strong></a>`).join("")}</div></section>
    </div></section>`;
  };

  R.product = function () {
    const params = new URLSearchParams(location.search);
    const product = D.products.find((item) => item.id === params.get("id")) || D.products[0];
    const gallery = product.gallery || [product.image];
    const allSizes = [40, 41, 42, 43, 44, 45];
    const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
    const related = D.products.filter((item) => item.id !== product.id);
    const recentProducts = E.getState("recent-products", []).map((id) => D.products.find((item) => item.id === id)).filter(Boolean).filter((item) => item.id !== product.id);
    const galleryMarkup = gallery.map((image, index) => `<button class="gallery-thumb" type="button" aria-label="عرض الصورة ${index + 1}" aria-pressed="${index === 0}" data-gallery-index="${index}" data-gallery-image="${E.asset(image)}"><img src="${E.asset(image)}" alt="" loading="${index ? "lazy" : "eager"}"></button>`).join("");
    return `<section class="product-page"><div class="container">
      <article class="product-detail" data-current-product="${product.id}" data-gallery-count="${gallery.length}">
        <div class="product-gallery" aria-label="معرض صور المنتج">
          <button class="product-gallery__main image-loading" type="button" data-action="open-lightbox" aria-label="تكبير صورة ${product.name}">
            <img src="${E.asset(gallery[0])}" alt="${product.name}" data-gallery-main fetchpriority="high">
            <span class="gallery-zoom material-symbols-outlined" aria-hidden="true">zoom_in</span>
            <span class="gallery-counter"><b data-gallery-current>1</b> / ${gallery.length}</span>
          </button>
          <div class="product-gallery__thumbs">${galleryMarkup}<button class="gallery-thumb gallery-thumb--video" type="button" data-action="video-placeholder" aria-label="فيديو المنتج قريبًا"><span class="material-symbols-outlined">play_circle</span><small>فيديو</small></button></div>
        </div>
        <div class="product-info">
          <nav aria-label="مسار التنقل" class="breadcrumb"><a href="${E.url("pages/home.html")}">الرئيسية</a><span>/</span><a href="${E.url(`pages/products.html?category=${encodeURIComponent(product.category)}`)}">${product.category}</a><span>/</span><span aria-current="page">${product.shortName}</span></nav>
          <div class="product-heading"><span class="eyebrow">${product.badge || "Eldawody"}</span><h1>${product.name}</h1><a class="product-rating" href="#reviews" aria-label="تقييم ${product.rating} من 5، ${product.reviewCount} مراجعة"><span aria-hidden="true">★★★★★</span><b>${product.rating}</b><u>${product.reviewCount} مراجعة</u></a></div>
          <div class="product-price"><span class="price">${E.money(product.price)}</span>${product.oldPrice ? `<span class="old-price">${E.money(product.oldPrice)}</span><span class="discount">خصم ${discount}%</span>` : ""}</div>
          <div class="product-decision-strip" aria-label="ملخص سريع للمنتج"><span><small>الخامة</small><b>${product.category === "رياضي" ? "مرنة" : "جلد طبيعي"}</b></span><span><small>القَصّة</small><b>قياسية</b></span><span><small>الاستخدام</small><b>${product.category === "كلاسيك" ? "مناسبات وشغل" : "يومي"}</b></span></div>
          <div class="stock-line ${product.stock ? "" : "is-out"}"><span class="status-dot"></span><strong>${product.stock ? "متوفر الآن" : "غير متوفر حاليًا"}</strong>${product.stock > 0 && product.stock <= 5 ? `<span>متبقي ${product.stock} قطع فقط</span>` : ""}</div>
          <div class="choice-group"><strong>اللون: <span class="muted" data-selected-color>${product.colors[0]}</span></strong><div class="color-options">${product.colors.map((color, index) => `<button class="color-swatch" type="button" style="--swatch:${["#3b2f2f", "#111", "#bd8d5d", "#ddd"][index] || "#777"}" aria-label="${color}" aria-pressed="${index === 0}" data-color="${color}"></button>`).join("")}</div></div>
          <div class="choice-group"><div class="split"><strong>اختر المقاس</strong><button class="text-link" type="button" data-action="open-size-guide" data-product="${product.id}">مش متأكد من مقاسك؟ اعرف مقاسك</button></div>
            <div class="size-options">${allSizes.map((size) => {
              const unavailable = !product.sizes.includes(size) || product.unavailableSizes.includes(size);
              return `<button class="size-option ${unavailable ? "is-unavailable" : ""}" type="button" aria-pressed="false" data-size="${size}" ${unavailable ? `disabled aria-label="مقاس ${size} غير متاح"` : ""}>${size}</button>`;
            }).join("")}</div><p class="field-hint">المقاسات أوروبية EU</p><p class="field-error" data-size-error hidden>من فضلك اختر المقاس المتاح قبل الإضافة.</p>
          </div>
          <details class="purchase-disclosure"><summary><span><span class="material-symbols-outlined">storefront</span>توفر المقاس في الفروع</span><span class="material-symbols-outlined disclosure-arrow">expand_more</span></summary><div class="availability">${D.branches.map((branch, index) => `<div class="availability__item"><span><span class="status-dot"></span>${branch.name}</span><strong>${index ? "مقاسات محددة" : "متوفر"}</strong></div>`).join("")}<a class="text-link" href="${E.url(`pages/branch.html?id=center&product=${product.id}`)}">تفاصيل التوفر في الفرع</a></div></details>
          <fieldset class="fulfillment-choice"><legend>طريقة الاستلام</legend><label><input type="radio" name="fulfillment" value="delivery" checked><span class="material-symbols-outlined">local_shipping</span><span><b>توصيل للعنوان</b><small>خلال 2–4 أيام عمل</small></span></label><label><input type="radio" name="fulfillment" value="pickup"><span class="material-symbols-outlined">store</span><span><b>استلام من الفرع</b><small>تأكيد الجاهزية خلال ساعتين</small></span></label></fieldset>
          <form class="delivery-estimator" data-delivery-estimator>
            <label for="delivery-area">اعرف موعد الوصول المتوقع</label>
            <div><select class="select" id="delivery-area" name="area"><option value="delta">الدلتا</option><option value="cairo">القاهرة والجيزة</option><option value="upper">الصعيد</option><option value="coast">الإسكندرية والساحل</option></select><button class="button button--secondary" type="submit">احسب</button></div>
            <p class="field-hint" data-delivery-result>اختر منطقتك للحصول على تقدير مبدئي قبل إتمام الطلب.</p>
          </form>
          <div class="purchase-row">
            <div class="quantity-control" aria-label="الكمية"><button type="button" data-action="product-quantity" data-delta="-1" aria-label="تقليل الكمية">−</button><output data-product-quantity>1</output><button type="button" data-action="product-quantity" data-delta="1" aria-label="زيادة الكمية">+</button></div>
            <button class="button button--block purchase-primary" type="button" data-action="add-selected" data-product="${product.id}" ${product.stock ? "" : "disabled"}><span class="button-label">أضف إلى السلة</span></button>
          </div>
          <div class="purchase-secondary"><button class="button button--secondary" type="button" data-action="buy-now" data-product="${product.id}" ${product.stock ? "" : "disabled"}>اشترِ الآن</button><button class="button button--ghost wishlist-wide" type="button" data-action="wishlist" data-product="${product.id}" aria-pressed="false"><span class="material-symbols-outlined" aria-hidden="true">favorite_border</span><span>أضف للمفضلة</span></button></div>
          <div class="product-share"><span class="muted">شارك الاختيار أو احفظ رابطه</span><button class="text-link" type="button" data-action="share-product" data-product="${product.id}"><span class="material-symbols-outlined" aria-hidden="true">ios_share</span> مشاركة</button></div>
          <div class="trust-list"><div><span class="material-symbols-outlined">event_available</span><span><b>التوصيل المتوقع</b><small>من 2 إلى 4 أيام عمل</small></span></div><div><span class="material-symbols-outlined">payments</span><span><b>دفع مرن وآمن</b><small>الدفع عند الاستلام أو بالبطاقة</small></span></div><div><span class="material-symbols-outlined">assignment_return</span><span><b>استبدال واسترجاع</b><small>وفق الشروط خلال المدة المحددة</small></span></div></div>
        </div>
      </article>
    </div></section>
    <div class="sticky-buy"><div><span class="muted">السعر</span><strong>${E.money(product.price)}</strong></div><button class="button" type="button" data-action="add-selected" data-product="${product.id}" ${product.stock ? "" : "disabled"}>أضف للسلة</button></div>
    <section class="section product-story"><div class="container product-story__grid"><div class="product-story__visual"><img src="${E.asset(gallery[1] || gallery[0])}" alt="تفاصيل ${E.escape(product.shortName)}" loading="lazy" width="720" height="720"></div><div class="product-story__copy"><span class="eyebrow">تفاصيل تصنع الفرق</span><h2>اختيار متوازن بين الشكل والراحة</h2><p>${product.material}. صُمم ليكون سهل التنسيق ويمنح القدم دعمًا واضحًا خلال الاستخدام.</p><div><span>01</span><p><b>تشطيب مدروس</b><small>تفاصيل نظيفة وخطوط هادئة تناسب أكثر من إطلالة.</small></p></div><div><span>02</span><p><b>راحة يومية</b><small>${product.fit}.</small></p></div><div><span>03</span><p><b>قرار أوضح</b><small>دليل مقاس وتوفر الفروع قبل إضافة المنتج.</small></p></div></div></div></section>
    <section class="section product-details-section"><div class="container product-accordions">
      ${[
        ["وصف المنتج", product.description || "تصميم عملي بخامات مريحة، مناسب للاستخدام اليومي مع تفاصيل Eldawody المعتادة."],
        ["الخامة والتفاصيل", `${product.material}. نعل ثابت ومريح مع تشطيب دقيق.`],
        ["المقاس والـFit", product.fit],
        ["تعليمات العناية", "ينظف بقطعة قماش ناعمة وجافة، ويُحفظ بعيدًا عن الرطوبة والحرارة المباشرة."],
        ["الشحن والتوصيل", "التوصيل خلال 2–4 أيام عمل حسب المحافظة، مع إمكانية متابعة الطلب."],
        ["الاستبدال والاسترجاع", "يمكن طلب الاستبدال أو الاسترجاع وفق حالة المنتج وشروط السياسة المعلنة."],
        ["الأسئلة الشائعة", "إذا كنت بين مقاسين، استخدم دليل المقاسات أو تواصل مع مساعد Eldawody قبل تأكيد الطلب."]
      ].map(([title, copy], index) => `<details class="product-accordion" ${index === 0 ? "open" : ""}><summary><span>${title}</span><span class="material-symbols-outlined">add</span></summary><div><p>${copy}</p></div></details>`).join("")}
    </div></section>
    <section class="section section--soft"><div class="container"><div class="section-title"><div><span class="eyebrow">اقتراحات قريبة</span><h2>منتجات مشابهة</h2></div></div><div class="product-grid">${related.filter((item) => item.category === product.category).concat(related).filter((item, index, arr) => arr.findIndex((candidate) => candidate.id === item.id) === index).slice(0, 4).map(E.productCard).join("")}</div></div></section>
    <section class="section"><div class="container"><div class="section-title"><div><span class="eyebrow">قد يناسبك</span><h2>قد يعجبك أيضًا</h2></div></div><div class="product-grid">${related.slice(0, 4).map(E.productCard).join("")}</div></div></section>
    ${recentProducts.length ? `<section class="section recently-viewed"><div class="container"><div class="section-title"><div><span class="eyebrow">تابع من حيث توقفت</span><h2>شوهدت مؤخرًا</h2></div></div><div class="product-grid">${recentProducts.slice(0, 4).map(E.productCard).join("")}</div></div></section>` : ""}
    <section class="section section--soft" id="reviews"><div class="container reviews-layout"><div><span class="eyebrow">معاينة تجربة التقييمات</span><h2>آراء العملاء</h2><p class="demo-note"><span class="material-symbols-outlined" aria-hidden="true">info</span> المحتوى التالي تجريبي لحين ربط التقييمات الفعلية بالـBackend.</p><div class="review-score"><strong>${product.rating}</strong><span><span class="stars">★★★★★</span><small>بيانات عرض تجريبية</small></span></div></div><div class="review-list"><article><div class="split"><strong>الخامة والمقاس ممتازان</strong><span class="stars">★★★★★</span></div><p>مثال توضيحي لشكل مراجعة العميل بعد إتمام الشراء.</p><small>مراجعة تجريبية</small></article><article><div class="split"><strong>اختيار موفق</strong><span class="stars">★★★★☆</span></div><p>سيظهر هنا رأي عميل حقيقي بعد ربط نظام المراجعات.</p><small>مراجعة تجريبية</small></article></div></div></section>`;
  };

  R.sizeFinder = function () {
    const params = new URLSearchParams(location.search);
    const step = params.get("step") || "type";
    const product = params.get("product") || "classic-oxford";
    const steps = { type: 1, measure: 2, result: 3 };
    let body = "";
    if (step === "type") {
      body = `<div class="page-heading"><span class="eyebrow">الخطوة 1 من 3</span><h1>ابحث عن مقاسك المثالي</h1><p class="muted">حدد نوع الحذاء الذي تبحث عنه.</p></div><div class="finder-types">${D.categories.slice(0, 4).map((category, index) => `<button class="finder-type" type="button" aria-pressed="${index === 0}" data-finder-type="${category.name}"><img src="${E.asset(category.image)}" alt="" style="width:72px;height:72px;object-fit:cover;border-radius:4px"><strong>${category.name}</strong></button>`).join("")}</div><a class="button button--block" href="${E.url(`pages/size-finder.html?step=measure&product=${product}`)}">التالي</a>`;
    } else if (step === "measure") {
      body = `<div class="page-heading"><span class="eyebrow">الخطوة 2 من 3</span><h1>قياس القدم</h1><p class="muted">قف على ورقة، علّم بداية الكعب وأطول إصبع، ثم قس المسافة بالسنتيمتر.</p></div><div class="measure-illustration"><img src="${E.asset(D.images.measure)}" alt="شريط قياس لمساعدة تحديد مقاس القدم" style="width:100%;height:220px;object-fit:cover"></div><div class="field"><label for="foot-length">طول القدم بالسنتيمتر</label><input class="input" id="foot-length" type="number" min="22" max="32" step=".1" value="26.5" inputmode="decimal"></div><fieldset class="field"><legend class="legend">عرض القدم</legend><div class="chip-row"><button class="chip" type="button" aria-pressed="false">ضيقة</button><button class="chip" type="button" aria-pressed="true">عادية</button><button class="chip" type="button" aria-pressed="false">عريضة</button></div></fieldset><a class="button button--block" href="${E.url(`pages/size-finder.html?step=result&product=${product}`)}">اعرض المقاس المناسب</a>`;
    } else {
      body = `<div class="page-heading"><span class="eyebrow">الخطوة 3 من 3</span><h1>مقاسك المقترح</h1><p class="muted">بناءً على طول القدم ونوع الحذاء.</p></div><div class="size-result"><span class="muted">المقاس الأوروبي</span><strong>42</strong><span>EU</span></div><div class="surface stack" style="padding:16px"><strong>ملاحظة المقاس</strong><p class="muted">هذا الموديل مناسب لمقاسك المعتاد. اختر 42 للحصول على أفضل راحة.</p></div><div class="cluster"><a class="button" href="${E.url(`pages/product.html?id=${product}&size=42`)}">العودة للمنتج</a><button class="button button--secondary" type="button" data-action="size-result-cart" data-product="${product}" data-size="42">أضف للسلة بمقاس 42</button></div>`;
    }
    return `<section class="section"><div class="container"><article class="surface finder-shell"><div class="progress" aria-label="التقدم"><div class="progress__bar" style="width:${steps[step] * 33.333}%"></div></div>${body}</article></div></section>`;
  };
})();
