# Responsive Matrix

| العنصر | 390px Mobile | 768px Tablet | 1024px Small Desktop | 1440px Desktop |
|---|---|---|---|---|
| Header | شريط مختصر + إجراءات أساسية | شريط مضغوط | تنقل كامل وبحث | حاوية 1280px كاملة |
| Bottom Navigation | ظاهر وثابت | ظاهر عند الحاجة حتى 899px | مخفي | مخفي |
| Product Grid | عمودان | 3 أعمدة | 3 أعمدة + فلاتر | 4 أعمدة + Sidebar |
| Filters | Bottom Sheet | Bottom Sheet/Panel | Sidebar | Sidebar |
| Product Details | صورة كاملة + CTA ثابت | عمودان | عمودان | Gallery + معلومات ثابتة نسبيًا |
| Checkout | عمود واحد | عمود واحد واسع | ملخص جانبي | ملخص جانبي ثابت |
| Account | تنقل بطاقات | قائمة علوية/بطاقات | Sidebar | Sidebar |
| Chatbot | عرض شبه كامل فوق Bottom Nav | Panel عائم | 380px Panel | 400px Panel |
| Footer | أقسام Accordion مبسطة | شبكة جزئية | شبكة كاملة | شبكة كاملة |
| Touch/Focus | أهداف ≥44px | أهداف ≥44px | Focus واضح | Hover + Focus واضح |

## قواعد عامة

- Mobile-first ولا يوجد Horizontal Scroll.
- الصور تستخدم `object-fit` ونسبًا متجاوبة.
- CTA المهمة Sticky على Mobile حيث تظهر في Stitch.
- الـChatbot يبتعد عن Bottom Navigation وCTA الثابتة.
- Light هو المرجع البصري من Stitch؛ Dark يستخدم نفس البنية مع متغيرات ألوان داخل الصفحة نفسها.
- `prefers-reduced-motion` يعطّل الحركات غير الضرورية.

