import type { Product } from "@/entities/products";
import { ProductVolume } from "@/entities/products";

export const PRODUCT_DEEP_CARE_BALM: Product = {
  id: "prod-deep-care-balm",
  code: "31371 / 31341 ",
  name: "Нічний бальзам для глибокого догляду Deep Care Overnight Balm",
  nameEn: "Deep Care Overnight Balm",
  nameUa: "Нічний бальзам для глибокого догляду",
  slug: "deep-care-balm",
  categoryId: "heat-protection",
  gallery: [
    {
      type: "image",
      url: "/images/products/blowout-cream-50ml.jpg",
      alt: "NEWSHA BLOWOUT CREAM 50 мл",
      isPrimary: true,
    },
    {
      type: "image",
      url: "/images/products/blowout-cream-125ml.jpg",
      alt: "NEWSHA BLOWOUT CREAM 125 мл",
      isPrimary: false,
    },
  ],
  shortDescription:
    "Нічний бальзам, що інтенсивно доглядає та відновлює волосся. Проникає в структуру волосся, зволожує та зміцнює його.",
  description: `Нічний бальзам для глибокого відновлення Deep Care Overnight Balm розроблений для глибокої регенерації та інтенсивного зволоження волосся протягом сну.`,
  howToUse:
    "Нанесіть на вимите та підсушене рушником, або сухе волосся (по довжині та на кінчики). Рекомендується використовувати 2-4 натискання. Продукт слід ретельно розподілити та не змивати",
  effects: `• Волосся стає м’яким, гладким і блискучим.
• Поступово відновлюється структура пошкоджених ділянок волосся, особливо після фарбування або термічного впливу.
• Забезпечує тривалий ефект зволоження, запобігає появі посічених кінчиків та зберігає гладкість волосся.
• Легкість при розчісуванні та укладанні волосся, особливо на ранок після застосування бальзаму вночі.`,
  ingredients:
    "AQUA, GLYCERIN, ISOAMYL LAURATE, BIS-(ISOSTEAROYL/OLEOYL ISOPROPYL) DIMONIUM METHOSULFATE, XANTHAN GUM, COCO-CAPRYLATE/CAPRATE, VITIS VINIFERA SEED OIL, SODIUM PCA, CARRAGEENAN, DISTARCH PHOSPHATE, SODIUM BENZOATE, SODIUM HYALURONATE, PARFUM, CITRIC ACID, SODIUM ANISATE, SODIUM LEVULINATE, LINALYL ACETATE, LAVANDULA OIL, CAMELLIA SINENSIS LEAF EXTRACT, LINALOOL, CAMPHOR, EUCALYPTUS GLOBULUS OIL, POGOSTEMON CABLIN OIL, COUMARIN, SODIUM HYDROXIDE.",
  basePrice: 703,
  baseOldPrice: undefined,
  volumes: [
    {
      value: ProductVolume.V30,
      label: "30 мл",
      price: 703,
      inStock: true,
      stock: 20,
      unit: "ml",
      image: "/images/products/blowout-cream-50ml.jpg",
    },
    {
      value: ProductVolume.V100,
      label: "100 мл",
      price: 1536,
      inStock: true,
      stock: 15,
      unit: "ml",
      image: "/images/products/blowout-cream-125ml.jpg",
    },
  ],
  needs: ["anti-frizz"],
  condition: ["frizz", "after-trichology"],
  tags: ["термозахист", "гладкість", "антифриз", "укладка феном"],
  isNew: true,
  isBestseller: true,
  isActive: true,
  reviewStats: {
    rating: 4.8,
    count: 12,
    breakdown: { 5: 10, 4: 2, 3: 0, 2: 0, 1: 0 },
  },
  seo: {
    title: "Крем термозахист BLOWOUT CREAM | NEWSHA",
    description:
      "Легкий крем з термозахистом і ефектом швидкого висихання для гладкого, сяючого волосся без пухнастості.",
    keywords: ["крем термозахист", "blowout cream", "термозахист фен", "захист волосся від тепла"],
    ogImage: "/images/products/blowout-cream-50ml.jpg",
  },
};
