# Motion System

## Tokens

| Token | القيمة | الاستخدام |
|---|---:|---|
| `--motion-fast` | 160ms | Hover، Focus، اختيار المقاس واللون، Heart feedback |
| `--motion-normal` | 240ms | Modal، Bottom Sheet، Gallery crossfade، Header |
| `--motion-slow` | 460ms | Scroll reveal وHero entrance |
| `--ease-standard` | `cubic-bezier(.2,.7,.2,1)` | الحركة العامة |
| `--ease-emphasized` | `cubic-bezier(.2,.8,.2,1)` | الدخول والتأكيد |
| `--ease-exit` | `cubic-bezier(.4,0,1,1)` | الخروج |
| `--stagger-step` | 55ms | ظهور العناصر المتكررة |

## الحركة المطبقة

- Cross-document View Transitions: Fade مع إزاحة رأسية 3–4px ومدة 220–240ms تقريبًا.
- Fallback: التنقل الطبيعي دون شاشة وسيطة، مع قفل قصير للنقر المتكرر.
- Prefetch: عند Hover على Desktop، Focus بلوحة المفاتيح، Touch Intent، وبحد أقصى رابطين قرب Viewport.
- Scroll Reveal: Fade Up بمقدار 18px، مرة واحدة، مع Stagger حتى 165ms.
- Header: دخول من أعلى بمقدار 8px وCompact spacing عند Scroll.
- Hero: ظهور متدرج للنص وCTA دون حركة مستمرة للصورة.
- Product Card: رفع 3px، تكبير صورة بحد أقصى 1.025، وتبديل الصورة البديلة.
- Gallery: Crossfade قصير، مؤشر Thumbnail، Swipe، وLightbox Fade/Scale.
- Cart/Wishlist: Loading/Success للزر، Pulse للعداد، وHeart Pop قصير.
- Modal/Bottom Sheet: Backdrop Fade وContent Translate/Scale.
- Chatbot: Fade/Scale للوحة وTyping dots قصيرة.
- Skeleton: Shimmer خفيف مع أبعاد ثابتة لمنع CLS.

## قواعد الأداء

- الحركة تعتمد أساسًا على `transform` و`opacity`.
- Event Delegation موحد للتفاعلات المتكررة.
- Header Scroll يستخدم `requestAnimationFrame`.
- IntersectionObserver يوقف المراقبة بعد أول ظهور.
- الصور أسفل الطي `loading="lazy"`، والصورة الرئيسية تستخدم `fetchpriority="high"`.

## Reduced Motion

يوجد `@media (prefers-reduced-motion: reduce)` في النظام المشترك:

- View Transitions تتوقف.
- جميع Animation/Transition durations تصبح شبه فورية.
- Smooth Scroll يتوقف.
- عناصر Scroll Reveal تظل ظاهرة.
- Skeleton والحركات الزخرفية لا تستمر.

المحتوى لا يعتمد على JavaScript ليكون مرئيًا؛ الإخفاء المؤقت يبدأ فقط بعد إضافة `motion-ready`.
