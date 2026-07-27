# Route Map

| رقم Stitch | الصفحة/الحالة المنطقية | المسار |
|---|---|---|
| 10 | Wishlist | `pages/wishlist.html` |
| 11 | Cart | `pages/cart.html` |
| 12 | Checkout — Customer Information | `pages/checkout.html?step=customer` |
| 13 | Checkout — Home Delivery | `pages/checkout.html?step=delivery` |
| 14 | Checkout — Branch Pickup | `pages/checkout.html?step=pickup` |
| 15 | Checkout — Payment and Review | `pages/checkout.html?step=payment` |
| 16 | Order Success | `pages/order-success.html` |
| 17 | Order Tracking | `pages/track-order.html` |
| 18 | Chatbot — Closed Launcher | `pages/home.html?chat=closed` |
| 19 | Chatbot — Welcome | `pages/home.html?chat=welcome` |
| 20 | Chatbot — Preference Questions | `pages/home.html?chat=preferences` |
| 21 | Chatbot — Product Recommendations | `pages/home.html?chat=recommendations` |
| 22 | Chatbot — Size Selection | `pages/home.html?chat=size` |
| 23 | Chatbot — Added to Cart | `pages/home.html?chat=added` |
| 24 | Chatbot — Order Tracking | `pages/home.html?chat=tracking` |
| 25 | Chatbot — Unknown Intent | `pages/home.html?chat=unknown` |
| 26 | Chatbot — Waiting for Support | `pages/home.html?chat=waiting` |
| 27 | Chatbot — Human Handoff | `pages/home.html?chat=handoff` |
| 28 | Chatbot — Previous Conversations | `pages/home.html?chat=history` |
| 29 | Chatbot — Conversation Rating | `pages/home.html?chat=rating` |
| 30 | Account — Login | `pages/login.html` |
| 31 | Account — Create Account | `pages/register.html` |
| 32 | Account — Forgot Password | `pages/forgot-password.html` |
| 33 | Account — Verify Code and Reset Password | `pages/reset-password.html` |
| 34 | Account — Overview | `pages/account.html` |
| 35 | Account — Personal Details and Saved Size | `pages/profile.html` |
| 36 | Account — Saved Addresses | `pages/addresses.html` |
| 37 | Account — Add or Edit Address | `pages/address-form.html` |
| 38 | Account — My Orders | `pages/orders.html` |
| 39 | Account — Delivered Order Details | `pages/order-details.html` |
| 40 | Account — Exchange or Return Request | `pages/return-request.html` |
| 41 | Account — Exchange Request Submitted | `pages/return-success.html` |
| 42 | Account — Notifications | `pages/notifications.html` |
| 43 | Offers | `pages/offers.html` |
| 44 | Offer Details | `pages/offer.html` |
| 45 | Branches Overview | `pages/branches.html` |
| 46 | Branch Details — Center Street | `pages/branch.html?id=center` |
| 47 | Branch Details — El-Shaheed El-Maghraby | `pages/branch.html?id=maghraby` |
| 48 | Contact Us | `pages/contact.html` |
| 49 | About Eldawody | `pages/about.html` |
| 50 | Frequently Asked Questions | `pages/faq.html` |
| 51 | Shipping Policy | `pages/shipping-policy.html` |
| 52 | Exchange and Return Policy | `pages/return-policy.html` |
| 53 | Privacy Policy | `pages/privacy.html` |
| 54 | Terms and Conditions | `pages/terms.html` |
| 01 | Splash | `index.html` |
| 02 | Home | `pages/home.html` |
| 03 | Categories | `pages/categories.html` |
| 04 | All Products | `pages/products.html` |
| 05 | Smart Search | `pages/search.html` |
| 06 | Product Details | `pages/product.html` |
| 07 | Size Finder — Choose Type | `pages/size-finder.html?step=type` |
| 08 | Size Finder — Measurement | `pages/size-finder.html?step=measure` |
| 09 | Size Finder — Result | `pages/size-finder.html?step=result` |

> معاملات `step` و`chat` و`id` تمثل حالات أو نسخًا داخل الصفحة المنطقية نفسها، وليست صفحات Responsive أو Theme مكررة.

## حالات النظام

تُعرض داخل الصفحة الحالية باستخدام معامل `system`:

- `?system=loading`
- `?system=empty`
- `?system=error`
- `?system=offline`
- `?system=success`
- `?system=404`
