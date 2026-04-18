export interface Product {
  id: string;
  slug: string;
  category: "bags" | "watches" | "sunglasses" | "accessories";
  price: number;
  originalPrice?: number;
  isNew?: boolean;
  isSale?: boolean;
  isFeatured?: boolean;
  images: string[];
  translations: {
    en: { name: string; description: string; details: string };
    fr: { name: string; description: string; details: string };
    ar: { name: string; description: string; details: string };
  };
}

export const products: Product[] = [
  // ===== BAGS =====
  {
    id: "bag-1",
    slug: "leather-crossbody-bag",
    category: "bags",
    price: 450,
    originalPrice: 580,
    isSale: true,
    isFeatured: true,
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600",
    ],
    translations: {
      en: {
        name: "Leather Crossbody Bag",
        description: "Elegant genuine leather crossbody bag with adjustable strap. Perfect for everyday use — fits your phone, wallet, and essentials.",
        details: "Material: Genuine leather | Size: 22x16x8 cm | Strap: Adjustable 90-140cm | Colors: Black, Tan, Burgundy",
      },
      fr: {
        name: "Sac Bandoulière en Cuir",
        description: "Élégant sac bandoulière en cuir véritable avec sangle réglable. Parfait pour une utilisation quotidienne.",
        details: "Matière : Cuir véritable | Taille : 22x16x8 cm | Sangle : Réglable 90-140cm | Couleurs : Noir, Fauve, Bordeaux",
      },
      ar: {
        name: "حقيبة جلدية كروس بودي",
        description: "حقيبة أنيقة من الجلد الطبيعي مع حزام قابل للتعديل. مثالية للاستخدام اليومي.",
        details: "المادة: جلد طبيعي | الحجم: 22x16x8 سم | الحزام: قابل للتعديل 90-140 سم | الألوان: أسود، بيج، بوردو",
      },
    },
  },
  {
    id: "bag-2",
    slug: "canvas-tote-bag",
    category: "bags",
    price: 280,
    isNew: true,
    images: [
      "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?w=600",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    ],
    translations: {
      en: {
        name: "Canvas Tote Bag",
        description: "Sustainable canvas tote with minimalist NOVA branding. Spacious, durable, and stylish for work or weekend.",
        details: "Material: Heavy canvas | Size: 40x38x12 cm | Handles: 60cm | Machine washable",
      },
      fr: {
        name: "Tote Bag en Toile",
        description: "Tote en toile durable avec branding NOVA minimaliste. Spacieux et stylé pour le travail ou le weekend.",
        details: "Matière : Toile robuste | Taille : 40x38x12 cm | Anses : 60cm | Lavable en machine",
      },
      ar: {
        name: "حقيبة توت كانفاس",
        description: "حقيبة كانفاس مستدامة بتصميم NOVA بسيط. واسعة ومتينة وأنيقة للعمل أو نهاية الأسبوع.",
        details: "المادة: كانفاس ثقيل | الحجم: 40x38x12 سم | المقابض: 60 سم | قابلة للغسيل بالغسالة",
      },
    },
  },
  {
    id: "bag-3",
    slug: "mini-backpack",
    category: "bags",
    price: 350,
    isFeatured: true,
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=600",
    ],
    translations: {
      en: {
        name: "Mini Backpack",
        description: "Compact and stylish mini backpack. Multiple compartments keep you organized. Perfect for city exploring.",
        details: "Material: Vegan leather | Size: 28x22x10 cm | Compartments: 3 | Laptop sleeve: up to 11 inch",
      },
      fr: {
        name: "Mini Sac à Dos",
        description: "Mini sac à dos compact et élégant. Plusieurs compartiments pour rester organisé.",
        details: "Matière : Cuir vegan | Taille : 28x22x10 cm | Compartiments : 3 | Poche laptop : jusqu'à 11 pouces",
      },
      ar: {
        name: "حقيبة ظهر صغيرة",
        description: "حقيبة ظهر صغيرة أنيقة ومدمجة. حجرات متعددة للتنظيم. مثالية لاستكشاف المدينة.",
        details: "المادة: جلد نباتي | الحجم: 28x22x10 سم | الحجرات: 3 | جيب اللابتوب: حتى 11 بوصة",
      },
    },
  },

  // ===== WATCHES =====
  {
    id: "watch-1",
    slug: "classic-watch-silver",
    category: "watches",
    price: 890,
    isFeatured: true,
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
      "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=600",
    ],
    translations: {
      en: {
        name: "Classic Silver Watch",
        description: "Timeless silver watch with minimalist dial. Japanese quartz movement. A wardrobe essential for every occasion.",
        details: "Case: Stainless steel 40mm | Band: Genuine leather | Movement: Japanese quartz | Water resistance: 30m",
      },
      fr: {
        name: "Montre Classique Argentée",
        description: "Montre argentée intemporelle avec cadran minimaliste. Mouvement quartz japonais.",
        details: "Boîtier : Acier inoxydable 40mm | Bracelet : Cuir véritable | Mouvement : Quartz japonais | Résistance eau : 30m",
      },
      ar: {
        name: "ساعة كلاسيكية فضية",
        description: "ساعة فضية خالدة بوجه بسيط. حركة كوارتز يابانية. ضرورة لكل مناسبة.",
        details: "الحاوية: ستانلس ستيل 40مم | السوار: جلد طبيعي | الحركة: كوارتز ياباني | مقاومة الماء: 30م",
      },
    },
  },
  {
    id: "watch-2",
    slug: "digital-watch-black",
    category: "watches",
    price: 650,
    isNew: true,
    images: [
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600",
      "https://images.unsplash.com/photo-1617043786394-f977fa12eddf?w=600",
    ],
    translations: {
      en: {
        name: "Digital Sport Watch",
        description: "Bold black digital watch with sport features. Stopwatch, alarm, and backlight. Built for the active lifestyle.",
        details: "Case: Resin 45mm | Band: Silicone | Features: Stopwatch, Alarm, Backlight | Water resistance: 100m",
      },
      fr: {
        name: "Montre Sport Digitale",
        description: "Montre digitale noire avec fonctions sport. Chronomètre, alarme et rétroéclairage.",
        details: "Boîtier : Résine 45mm | Bracelet : Silicone | Fonctions : Chrono, Alarme, Rétro | Résistance eau : 100m",
      },
      ar: {
        name: "ساعة رياضية رقمية",
        description: "ساعة رقمية سوداء جريئة بمميزات رياضية. موقف، منبه، وإضاءة خلفية.",
        details: "الحاوية: راتنج 45مم | السوار: سيليكون | المميزات: إيقاف، منبه، إضاءة | مقاومة الماء: 100م",
      },
    },
  },
  {
    id: "watch-3",
    slug: "minimalist-watch-gold",
    category: "watches",
    price: 1200,
    originalPrice: 1500,
    isSale: true,
    isFeatured: true,
    images: [
      "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=600",
      "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=600",
    ],
    translations: {
      en: {
        name: "Minimalist Gold Watch",
        description: "Ultra-slim gold watch with sapphire crystal glass. The pinnacle of understated elegance for formal occasions.",
        details: "Case: Gold PVD 38mm | Band: Italian leather | Glass: Sapphire crystal | Thickness: 6mm",
      },
      fr: {
        name: "Montre Minimaliste Or",
        description: "Montre ultra-fine dorée avec verre saphir. L'élégance discrète pour les occasions formelles.",
        details: "Boîtier : PVD Or 38mm | Bracelet : Cuir italien | Verre : Crystal saphir | Épaisseur : 6mm",
      },
      ar: {
        name: "ساعة ذهبية مينيمالست",
        description: "ساعة ذهبية نحيفة للغاية بزجاج ياقوت. قمة الأناقة الهادئة للمناسبات الرسمية.",
        details: "الحاوية: PVD ذهبي 38مم | السوار: جلد إيطالي | الزجاج: كريستال ياقوت | السماكة: 6مم",
      },
    },
  },

  // ===== SUNGLASSES =====
  {
    id: "sunglass-1",
    slug: "aviator-sunglasses",
    category: "sunglasses",
    price: 320,
    isFeatured: true,
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    ],
    translations: {
      en: {
        name: "Classic Aviator Sunglasses",
        description: "Iconic aviator-style sunglasses with UV400 protection. Lightweight metal frame in gold or silver finish.",
        details: "Lens: Polarized UV400 | Frame: Stainless steel | Width: 140mm | Weight: 18g",
      },
      fr: {
        name: "Lunettes Aviateur Classiques",
        description: "Lunettes de soleil aviateur iconiques avec protection UV400. Monture métallique légère.",
        details: "Verres : Polarisés UV400 | Monture : Inox | Largeur : 140mm | Poids : 18g",
      },
      ar: {
        name: "نظارة أفياتور كلاسيكية",
        description: "نظارة أفياتور أيقونية بحماية UV400. إطار معدني خفيف بتشطيب ذهبي أو فضي.",
        details: "العدسات: مستقطبة UV400 | الإطار: ستانلس ستيل | العرض: 140مم | الوزن: 18 جم",
      },
    },
  },
  {
    id: "sunglass-2",
    slug: "round-sunglasses",
    category: "sunglasses",
    price: 290,
    isNew: true,
    images: [
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600",
      "https://images.unsplash.com/photo-1577803645773-f96470509666?w=600",
    ],
    translations: {
      en: {
        name: "Round Retro Sunglasses",
        description: "Trendy round sunglasses with colored lenses. A retro look that never goes out of style.",
        details: "Lens: Tinted UV400 | Frame: Acetate | Lens width: 48mm | Available in 6 colors",
      },
      fr: {
        name: "Lunettes Rondes Rétro",
        description: "Lunettes de soleil rondes tendance avec verres colorés. Un look rétro indémodable.",
        details: "Verres : Teintés UV400 | Monture : Acétate | Largeur verres : 48mm | 6 couleurs",
      },
      ar: {
        name: "نظارة دائرية ريترو",
        description: "نظارة دائرية عصرية بعدسات ملونة. مظهر ريترو لا يخرج عن الموضة.",
        details: "العدسات: ملونة UV400 | الإطار: أسيتات | عرض العدسة: 48مم | 6 ألوان",
      },
    },
  },
  {
    id: "sunglass-3",
    slug: "sport-sunglasses",
    category: "sunglasses",
    price: 250,
    images: [
      "https://images.unsplash.com/photo-1625591339971-4b6b7a7b0f0e?w=600",
      "https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=600",
    ],
    translations: {
      en: {
        name: "Sport Sunglasses",
        description: "High-performance sport sunglasses with wraparound frame. Ideal for outdoor activities and driving.",
        details: "Lens: Polarized mirrored | Frame: TR90 flexible | Grip: Anti-slip temples | Sport activities",
      },
      fr: {
        name: "Lunettes de Sport",
        description: "Lunettes de sport hautes performances avec monture enveloppante. Idéal pour activités outdoor.",
        details: "Verres : Polarisés miroir | Monture : TR90 flexible | Branches : Anti-glisse | Sport",
      },
      ar: {
        name: "نظارة رياضية",
        description: "نظارة رياضية عالية الأداء بإطار محيطي. مثالية للأنشطة الخارجية وقيادة السيارات.",
        details: "العدسات: مستقطبة معكوسة | الإطار: TR90 مرن | المسند: مضاد للانزلاق | للرياضة",
      },
    },
  },

  // ===== ACCESSORIES =====
  {
    id: "acc-1",
    slug: "leather-wallet",
    category: "accessories",
    price: 180,
    isFeatured: true,
    images: [
      "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600",
      "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=600",
    ],
    translations: {
      en: {
        name: "Slim Leather Wallet",
        description: "Ultra-slim genuine leather wallet with RFID blocking. 6 card slots, 2 bill compartments. Fits in any pocket.",
        details: "Material: Genuine leather | Cards: 6 slots | RFID: Blocking | Thickness: 8mm | Colors: Black, Brown",
      },
      fr: {
        name: "Portefeuille Slim en Cuir",
        description: "Portefeuille ultra-mince en cuir véritable avec blocage RFID. 6 porte-cartes, 2 compartiments billets.",
        details: "Matière : Cuir véritable | Cartes : 6 slots | RFID : Blocage | Épaisseur : 8mm",
      },
      ar: {
        name: "محفظة جلدية نحيفة",
        description: "محفظة جلدية طبيعية نحيفة للغاية بحماية RFID. 6 خانات للبطاقات وخانتان للأوراق.",
        details: "المادة: جلد طبيعي | البطاقات: 6 خانات | RFID: حماية | السماكة: 8مم",
      },
    },
  },
  {
    id: "acc-2",
    slug: "beaded-bracelet-set",
    category: "accessories",
    price: 120,
    isNew: true,
    images: [
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600",
      "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600",
    ],
    translations: {
      en: {
        name: "Beaded Bracelet Set",
        description: "Set of 3 handcrafted beaded bracelets. Natural stones — tiger eye, onyx, and turquoise. Stackable style.",
        details: "Set: 3 bracelets | Stones: Tiger eye, Onyx, Turquoise | Size: Adjustable | Handcrafted in Morocco",
      },
      fr: {
        name: "Set de Bracelets en Perles",
        description: "Set de 3 bracelets artisanaux en perles. Pierres naturelles — oeil de tigre, onyx et turquoise.",
        details: "Set : 3 bracelets | Pierres : Oeil de tigre, Onyx, Turquoise | Taille : Ajustable | Artisanat marocain",
      },
      ar: {
        name: "طقم أساور خرز",
        description: "طقم من 3 أساور خرز يدوية الصنع. أحجار طبيعية — عين النمر والعقيق والفيروز.",
        details: "الطقم: 3 أساور | الأحجار: عين النمر، عقيق، فيروز | الحجم: قابل للتعديل | صناعة مغربية",
      },
    },
  },
  {
    id: "acc-3",
    slug: "silk-scarf",
    category: "accessories",
    price: 220,
    images: [
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600",
      "https://images.unsplash.com/photo-1603251579431-8041402bdeda?w=600",
    ],
    translations: {
      en: {
        name: "Silk Scarf",
        description: "Luxurious 100% silk scarf with Moroccan-inspired geometric prints. Wear as a scarf, hair accessory, or bag charm.",
        details: "Material: 100% silk | Size: 90x90cm | Care: Dry clean | Print: Moroccan geometric | Made in Morocco",
      },
      fr: {
        name: "Foulard en Soie",
        description: "Foulard luxueux 100% soie avec imprimés géométriques d'inspiration marocaine.",
        details: "Matière : 100% soie | Taille : 90x90cm | Entretien : Nettoyage à sec | Fabriqué au Maroc",
      },
      ar: {
        name: "وشاح حرير",
        description: "وشاح فاخر من الحرير 100% بطبعات هندسية مستوحاة من المغرب. ارتديه كوشاح أو إكسسوار شعر.",
        details: "المادة: حرير 100% | الحجم: 90x90 سم | العناية: تنظيف جاف | صنع في المغرب",
      },
    },
  },
];
