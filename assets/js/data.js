(function () {
  const images = {
    symbol: "assets/images/stitch/6d0f5ec186ce303f.png",
    wordmark: "assets/images/stitch/4185ffa658bd247e.png",
    hero: "assets/images/stitch/1d1560389b727e1d.jpg",
    classicBlack: "assets/images/stitch/dd7610500247f077.jpg",
    loaferTan: "assets/images/stitch/6595f0d2f8dfb1b6.jpg",
    sneakerTan: "assets/images/stitch/e98eee07199be596.jpg",
    sneakerGray: "assets/images/stitch/a3d0db0b59eb7161.jpg",
    loaferBeige: "assets/images/stitch/dbbf24584e2b1a0a.jpg",
    oxfordBrown: "assets/images/stitch/dbd42b7aa34dedfd.jpg",
    sneakerBlack: "assets/images/stitch/31fc5e447477565b.jpg",
    sandalBrown: "assets/images/stitch/089d654e3138301c.jpg",
    sneakerWhite: "assets/images/stitch/55fbd12c5b1ed756.jpg",
    sliponBlue: "assets/images/stitch/7b5fbe1c708d4208.jpg",
    classicBrown: "assets/images/stitch/f4dfe569dd8fb346.jpg",
    texture: "assets/images/stitch/7280b0d8ba39a0b0.jpg",
    measure: "assets/images/stitch/0014d5f1f495fecc.jpg",
    productMain: "assets/images/stitch/ce8ac1c3626dce0b.jpg",
    productTop: "assets/images/stitch/d0448edd67a684a5.jpg",
    productDetail: "assets/images/stitch/7fbec202f21756b4.jpg",
    casualBrown: "assets/images/stitch/25b1277de3ec475f.jpg",
    bootBrown: "assets/images/stitch/8fc1949318bab893.jpg",
    branchCenter: "assets/images/stitch/2a849591c87d874e.jpg",
    branchMaghraby: "assets/images/stitch/3e37c369571b34c0.jpg"
  };

  const products = [
    {
      id: "classic-oxford",
      name: "حذاء كلاسيك رجالي جلد طبيعي",
      shortName: "حذاء كلاسيك أكسفورد",
      category: "كلاسيك",
      price: 2450,
      oldPrice: 3200,
      image: images.productMain,
      gallery: [images.productMain, images.productTop, images.productDetail, images.classicBrown],
      colors: ["بني داكن", "أسود", "جملي"],
      sizes: [40, 41, 42, 43, 44],
      badge: "الأكثر مبيعًا",
      description: "جلد طبيعي مختار بعناية، تشطيب يدوي وبطانة مريحة للاستخدام اليومي والمناسبات."
    },
    {
      id: "natural-loafer",
      name: "لوفر جلد طبيعي بلون هافان",
      shortName: "لوفر جلد طبيعي",
      category: "لوفر",
      price: 1950,
      oldPrice: 2250,
      image: images.loaferTan,
      gallery: [images.loaferTan, images.loaferBeige, images.casualBrown],
      colors: ["هافان", "بيج"],
      sizes: [40, 41, 42, 43, 44],
      badge: "جديد"
    },
    {
      id: "black-sneaker",
      name: "سنيكرز رجالي أسود بخامة مرنة",
      shortName: "سنيكرز أسود",
      category: "رياضي",
      price: 2250,
      image: images.sneakerBlack,
      gallery: [images.sneakerBlack, images.sneakerGray],
      colors: ["أسود", "رمادي"],
      sizes: [40, 41, 42, 43, 44, 45],
      badge: "اختيار عملي"
    },
    {
      id: "white-runner",
      name: "سنيكرز رياضي أبيض خفيف",
      shortName: "سنيكرز أبيض",
      category: "رياضي",
      price: 1950,
      image: images.sneakerWhite,
      gallery: [images.sneakerWhite, images.sneakerGray],
      colors: ["أبيض", "رمادي"],
      sizes: [40, 41, 42, 43, 44],
      badge: "مريح"
    },
    {
      id: "blue-slipon",
      name: "حذاء صيفي سهل الارتداء",
      shortName: "سليب أون كحلي",
      category: "كاجوال",
      price: 1650,
      image: images.sliponBlue,
      gallery: [images.sliponBlue, images.sneakerGray],
      colors: ["كحلي", "رمادي"],
      sizes: [40, 41, 42, 43, 44],
      badge: "صيفي"
    },
    {
      id: "brown-boot",
      name: "بوت رجالي بني للاستخدام اليومي",
      shortName: "بوت بني",
      category: "بوت",
      price: 2850,
      image: images.bootBrown,
      gallery: [images.bootBrown, images.classicBrown],
      colors: ["بني", "أسود"],
      sizes: [41, 42, 43, 44, 45],
      badge: "جلد طبيعي"
    },
    {
      id: "summer-sandal",
      name: "صندل رجالي جلد مريح",
      shortName: "صندل جلد",
      category: "صيفي",
      price: 1450,
      image: images.sandalBrown,
      gallery: [images.sandalBrown],
      colors: ["بني"],
      sizes: [40, 41, 42, 43, 44],
      badge: "تهوية أفضل"
    },
    {
      id: "tan-sneaker",
      name: "سنيكرز جلد جملي بنعل أبيض",
      shortName: "سنيكرز جملي",
      category: "كاجوال",
      price: 2100,
      image: images.sneakerTan,
      gallery: [images.sneakerTan, images.casualBrown],
      colors: ["جملي"],
      sizes: [40, 41, 42, 43, 44],
      badge: "تشكيلة جديدة"
    }
  ];

  products.forEach((product, index) => {
    product.stock ??= [4, 12, 7, 0, 9, 3, 14, 6][index];
    product.rating ??= [4.9, 4.7, 4.8, 4.6, 4.5, 4.8, 4.6, 4.7][index];
    product.reviewCount ??= [86, 43, 71, 29, 18, 34, 22, 27][index];
    product.unavailableSizes ??= index % 3 === 0 ? [45] : index % 3 === 1 ? [40] : [44];
    product.material ??= product.category === "رياضي" ? "خامة مرنة وبطانة نسيجية تسمح بالتهوية" : "جلد طبيعي مختار وتشطيب يدوي";
    product.fit ??= product.category === "رياضي" ? "قَصّة مريحة؛ اختر مقاسك المعتاد" : "قَصّة قياسية مناسبة للمقاس المعتاد";
  });

  const categories = [
    { name: "كلاسيك", image: images.classicBrown },
    { name: "لوفر", image: images.loaferTan },
    { name: "رياضي", image: images.sneakerGray },
    { name: "كاجوال", image: images.sneakerTan },
    { name: "بوت", image: images.bootBrown },
    { name: "صيفي", image: images.sandalBrown }
  ];

  const branches = [
    {
      id: "center",
      name: "فرع شارع المركز",
      address: "دسوق، شارع المركز بجوار الميدان",
      phone: "01299997018",
      hours: "يوميًا من 10 ص إلى 11 م",
      image: images.branchCenter
    },
    {
      id: "maghraby",
      name: "فرع شارع الشهيد المغربي",
      address: "دسوق، شارع الشهيد المغربي",
      phone: "01299997018",
      hours: "يوميًا من 10 ص إلى 11 م",
      image: images.branchMaghraby
    }
  ];

  const orders = [
    {
      id: "ED-10482",
      date: "26 يوليو 2026",
      status: "جاري التوصيل",
      total: 5515,
      items: ["classic-oxford", "white-runner"]
    },
    {
      id: "ED-10361",
      date: "12 يوليو 2026",
      status: "تم التسليم",
      total: 3015,
      items: ["black-sneaker", "summer-sandal"]
    }
  ];

  window.EldawodyData = {
    images,
    products,
    categories,
    branches,
    orders,
    currentUser: {
      name: "أحمد محمد",
      phone: "01012345678",
      email: "ahmed.mohamed@example.com",
      savedSize: 42
    }
  };

  if (localStorage.getItem("eldawody-cart") === null) {
    localStorage.setItem("eldawody-cart", "[]");
  }
  if (localStorage.getItem("eldawody-wishlist") === null) {
    localStorage.setItem("eldawody-wishlist", "[]");
  }
})();
