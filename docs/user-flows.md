# User Flows

## المسارات الأساسية

1. Splash → Home → Categories/Search → Products → Product Details.
2. Product Details → اختيار اللون والمقاس → Add to Cart → Cart → Checkout → Order Success → Track Order.
3. Product Details → Size Finder → Measurement → Suggested Size → Product Details أو Cart.
4. Product Details → Wishlist → اختيار المقاس → Move to Cart.
5. Cart → Guest Checkout → Customer Information → Delivery أو Branch Pickup → Payment → Success.
6. Login/Create Account → Account/Checkout.
7. Account → Orders → Order Details → Exchange/Return Request → Submitted.
8. Chatbot → Preferences → Recommendations → Size Selection → Added to Cart.
9. Chatbot → Order Tracking أو Human Handoff → Rating/History.

## قواعد الربط

- Header وMobile Bottom Navigation يربطان Home وSearch وBranches وAccount وCart/Wishlist.
- Product cards تقود دائمًا إلى Product Details.
- CTA الدفع لا يعمل قبل قبول الشروط وإكمال الحقول المطلوبة.
- حالات Loading/Empty/Error/Success/No Internet/404 حالات ديناميكية داخل المكوّن أو shell، لا صفحات Stitch جديدة.
- العودة من كل خطوة تحفظ الحالة المؤقتة في Local Storage للسلة والمفضلة والثيم فقط.

