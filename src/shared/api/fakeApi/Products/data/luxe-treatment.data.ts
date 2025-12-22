import type { Product } from "@/entities/products";
import { ProductVolume } from "@/entities/products";

export const PRODUCT_LUXE_TREATMENT_OIL: Product = {
  id: "prod-luxe-treatment-oil",
  code: "28570 / 28571",
  name: "ОЛІЯ ЛЮКСОВИЙ ДОГЛЯД LUXE TREATMENT OIL",
  nameEn: "LUXE TREATMENT OIL",
  nameUa: "ОЛІЯ ЛЮКСОВИЙ ДОГЛЯД",
  slug: "luxe-treatment-oil",
  categoryId: "oils",
  gallery: [
    {
      type: "image",
      url: "/images/products/luxe-treatment-oil-30ml.jpg",
      alt: "Luxe Treatment Oil 30 мл",
      isPrimary: true,
    },
    {
      type: "image",
      url: "/images/products/luxe-treatment-oil-100ml.jpg",
      alt: "Luxe Treatment Oil 100 мл",
      isPrimary: false,
    },
  ],
  shortDescription:
    "Насичена, але легка олія для догляду і укладки з аргановою олією. Еластичність, блиск та ефект швидкого висихання.",
  description: `Наш універсальний засіб з аргановою олією має численні переваги: насичена, але легка олія для догляду і укладки надає волоссю еластичність, чіткість і додатковий блиск.
Luxe Treatment Oil прискорює висихання волосся і спрощує укладку.

Арганова олія багата на ненасичені жирні кислоти омега-3 і омега-9, які зміцнюють волосся, запобігають появі посічених кінчиків і надають волоссю здорового вигляду. Також містить концентровану кількість природних антиоксидантів і вітаміну Е.

ПЕРЕВАГИ:
• Насичена, але легка олія для догляду і укладки
• Забезпечує еластичність і розкішний блиск
• Ефект швидкого висихання`,
  howToUse:
    "Нанесіть невелику кількість на підсушене рушником волосся, приділяючи увагу середині довжини і кінчикам, далі укладіть як зазвичай. Для фінішу можна нанести невелику кількість на сухе волосся.",
  effects:
    "Еластичність, блиск, пом’якшення, зменшення посічених кінчиків, швидше висихання волосся.",
  ingredients:
    "CYCLOPENTASILOXANE, DIMETHICONE, ARGANIA SPINOSA KERNEL OIL, VACCINIUM MACROCARPON (CRANBERRY) SEED OIL, CORYLUS AVELLANA (HAZEL) SEED OIL, JUGLANS REGIA (WALNUT) SEED OIL, COCODIMONIUM HYDROXYPROPYL HYDROLYZED KERATIN, PARFUM, LIMONENE, HEXYL CINNAMAL, BENZYL BENZOATE, LINALOOL, COUMARIN, CI 47000, CI 26100, CI 60725.",
  basePrice: 1607,
  volumes: [
    {
      value: ProductVolume.V30,
      label: "30 мл",
      price: 1607,
      inStock: true,
      unit: "ml",
      image: "/images/products/luxe-treatment-oil-30ml.jpg",
    },
    {
      value: ProductVolume.V100,
      label: "100 мл",
      price: 2924,
      inStock: true,
      unit: "ml",
      image: "/images/products/luxe-treatment-oil-100ml.jpg",
    },
  ],
  tags: ["олія для волосся", "арганова олія", "блиск", "посічені кінчики"],
  isNew: true,
  isBestseller: true,
  isActive: true,
  reviewStats: {
    rating: 4.9,
    count: 20,
    breakdown: { 5: 18, 4: 2, 3: 0, 2: 0, 1: 0 },
  },
  seo: {
    title: "Luxe Treatment Oil | Олія для волосся з арганою",
    description:
      "Насичена, але легка олія з арганою для догляду і укладки. Еластичність, блиск і захист від посічених кінчиків.",
    keywords: ["олія для волосся", "арганова олія", "luxe treatment oil"],
    ogImage: "/images/products/luxe-treatment-oil-100ml.jpg",
  },
};
