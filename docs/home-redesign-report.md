# تقرير إعادة تصميم الصفحة الرئيسية

## النطاق

تمت إعادة تصميم الصفحة الرئيسية فقط مع الحفاظ على بنية HTML/CSS/Vanilla JavaScript متعددة الصفحات، وكل مسارات Eldawody الحالية، وصفحات المنتج والسلة والـCheckout دون إعادة بناء.

## الأقسام المنفذة

1. Announcement Bar متبدل بهدوء.
2. Header ثابت ومتقلص مع Mega Menu وMobile Drawer.
3. Hero سينمائي بأربعة أنماط: كلاسيك، كاجوال، رياضي، لوفر.
4. Quick Discovery Navigation.
5. Shop by Style Bento Grid.
6. New Arrivals Product Runway.
7. Product Spotlight باستخدام Sticky Layout وIntersectionObserver.
8. «اختار حسب يومك» مع اقتراحات متغيرة.
9. Bestseller Showcase.
10. Size Finder Experience.
11. Trust and Store Benefits.
12. تقييمات Demo قابلة للسحب والتحكم.
13. بطاقات الفروع ببيانات المشروع الحالية.
14. Newsletter Editorial Ending مع Footer الحالي.

## التفاعلات

- تبديل Hero يدويًا بلوحة المفاتيح أو المؤشر، وتدوير تلقائي واضح كل 4.8 ثانية.
- انتقال تلقائي لمنتجات «وصل حديثًا» كل 4.2 ثانية باتجاه متدرج مع CSS Scroll Snap.
- تبدأ الحركتان تلقائيًا دون زر تشغيل، وتتوقفان مؤقتًا فقط عند الضغط أو السحب أو Focus الفعلي، ثم تُستأنفان بعد خمول مناسب.
- يستمر تبديل Hero و«وصل حديثًا» تلقائيًا مع Reduce Motion، بينما تظل حركات Parallax وScroll Reveals الزائدة متوقفة.
- يوجد Fallback مضمّن داخل `home.html` يشغّل Hero و«وصل حديثًا» حتى عند تعذر تحميل `home.js`.
- Mega Menu على Desktop وDrawer على Mobile.
- سحب/Swipe وScroll Snap وأزرار تنقل للمنتجات والتقييمات.
- Wishlist وQuick Size وQuick Add وToast وتحديث عداد السلة.
- تبديل المناسبة وإعادة استخدام مكوّن Product Card الموحد.
- اختيار فرع مفضل داخل جلسة الصفحة.
- Newsletter validation وحالة نجاح تجريبية.
- Light/Dark Mode مع استمرار الاختيار بين الصفحات.
- Back to Top ومساعد Eldawody دون تغطية Bottom Navigation.

## عناصر تحتاج Backend مستقبلًا

- تسجيل البريد وإرسال حملات Newsletter.
- تقييمات العملاء الحقيقية وترتيب الأكثر طلبًا من بيانات المبيعات.
- المخزون الحي حسب المقاس والفرع وحالة فتح الفرع.
- حفظ الفرع المفضل في حساب العميل.
- حالة WhatsApp والدفع والشحن الحية.

## الاختبارات الفعلية

| الاختبار | النتيجة |
|---|---|
| 390 / 768 / 1024 / 1440px | ناجح — بدون Horizontal Scroll |
| Light Mode الافتراضي حتى مع نظام تشغيل Dark | ناجح |
| Dark Mode والاستمرار بعد Reload | ناجح |
| Reduced Motion فعلي عبر Chrome emulation | ناجح |
| Console وPage Errors | صفر |
| الصور المفقودة | صفر |
| الروابط الداخلية في الصفحة الرئيسية | 35 رابطًا، صفر Broken Links |
| الصور الخارجية وTikTok | صفر |
| Touch Targets أقل من 44px | صفر |
| Hero Switcher وKeyboard | ناجح |
| Hero Auto Rotate والتوقف/الاستئناف بعد التفاعل | ناجح |
| Product Runway Auto Scroll والتوقف عند Hover | ناجح |
| Product Runway وQuick Add | ناجح |
| Wishlist وCart Counter وToast | ناجح |
| Occasion Tabs | ناجح |
| Mobile Menu وTheme Toggle | ناجح |
| Chatbot وعدم تغطية Bottom Navigation | ناجح |
| Newsletter validation/success | ناجح |
| Back / Forward | ناجح |
| Ctrl+Click لفتح تبويب جديد | ناجح |
| المسار المحلي و`/Eldawody/` | ناجح |

## لقطات ما بعد التنفيذ

- `docs/home-audit/after-390.png`
- `docs/home-audit/after-1440.png`

تم التقاط نسخة «قبل» على المقاسين نفسيهما في بداية جلسة العمل واستخدامها لمراجعة الـAbove-the-fold والـVisual Hierarchy؛ لقطات «بعد» محفوظة داخل المشروع.
