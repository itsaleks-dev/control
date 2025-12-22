import type { Product } from "@/entities/products";
import { ProductVolume } from "@/entities/products";

export const PRODUCT_DEEP_CLEANSING: Product = {
  id: "prod-deep-cleansing-shampoo",
  code: "28553 / 28554",
  name: "ШАМПУНЬ ГЛИБОКЕ ОЧИЩЕННЯ DEEP CLEANSING SHAMPOO",
  nameEn: "DEEP CLEANSING SHAMPOO",
  nameUa: "ШАМПУНЬ ГЛИБОКЕ ОЧИЩЕННЯ",
  slug: "deep-cleansing-shampoo",
  categoryId: "shampoo-cleansing",
  gallery: [
    {
      type: "image",
      url: "/images/products/deep-cleansing-shampoo-80ml.jpg",
      alt: "Deep Cleansing Shampoo 80 мл",
      isPrimary: true,
    },
    {
      type: "image",
      url: "/images/products/deep-cleansing-shampoo-250ml.jpg",
      alt: "Deep Cleansing Shampoo 250 мл",
      isPrimary: false,
    },
  ],
  shortDescription:
    "Шампунь глибокого очищення видаляє себум, залишки стайлінгу, солі та силікони без пересушування шкіри голови.",
  description: `Шампунь NEWSHA Deep Cleansing – ваш помічник для глибокої очистки волосся та шкіри голови від себуму, стайлінгу, солей і силіконів. Екстракт виноградних кісточок має надпотужну антиоксидантну дію, дарує відчуття чистоти і свіжості.

Підходить для жирної шкіри голови та активних користувачів засобів для укладки. Також можна використовувати як детокс для всіх типів волосся. Deep Cleansing Shampoo глибоко очищує без сухості шкіри голови та втрати м’якості волосся завдяки кислому pH.

ПЕРЕВАГИ:
• Ефективне глибоке очищення волосся та шкіри голови без сухості
• Нормалізує роботу сальних залоз
• Підтримка здоров’я шкіри голови завдяки екстракту виноградних кісточок
• Для всіх типів волосся
• Без парабенів

АКТИВНИЙ ІНГРЕДІЄНТ:
Екстракт виноградних кісточок діє як натуральний засіб, що очищує, при цьому активуючи кровообіг і зміцнюючи волосся. Має антиоксидантну дію та захищає від впливу вільних радикалів.`,
  howToUse:
    "Нанесіть шампунь на вологе волосся та шкіру голови, помасажуйте, залиште на 2–3 хвилини, потім ретельно змийте. За необхідності повторіть. Для нормального/сухого волосся використовувати як детокс кожне 5-те миття.",
  effects: "Глибоке очищення, свіжість шкіри голови, нормалізація роботи сальних залоз.",
  ingredients:
    "AQUA, SODIUM LAURYL SULFATE, SODIUM LAURETH SULFATE, COCAMIDOPROPYL BETAINE, PPG-2 HYDROXYETHYL COCO/ISOSTEARAMIDE, COCAMIDE MIPA, SODIUM CHLORIDE, PARFUM, VITIS VINIFERA (GRAPE) SEED EXTRACT, VACCINIUM MACROCARPON (CRANBERRY) SEED OIL, CORYLUS AVELLANA (HAZEL) SEED OIL, JUGLANS REGIA (WALNUT) SEED OIL, PHENOXYETHANOL, GLUCONOLACTONE, TETRASODIUM EDTA, SODIUM BENZOATE, CALCIUM GLUCONATE, CITRIC ACID, BENZYL BENZOATE, AMYL CINNAMAL, LINALOOL, LINALYL ACETATE, HEXAMETHYLINDANOPYRAN, CI 47005, CI 59040, CI 61570.",
  basePrice: 855,
  volumes: [
    {
      value: ProductVolume.V80,
      label: "80 мл",
      price: 855,
      inStock: true,
      unit: "ml",
      image: "/images/products/deep-cleansing-shampoo-80ml.jpg",
    },
    {
      value: ProductVolume.V250,
      label: "250 мл",
      price: 1418,
      inStock: true,
      unit: "ml",
      image: "/images/products/deep-cleansing-shampoo-250ml.jpg",
    },
  ],
  tags: ["глибоке очищення", "детокс", "жирна", "очищення від стайлінгу"],
  isNew: false,
  isBestseller: true,
  isActive: true,
  reviewStats: {
    rating: 4.6,
    count: 14,
    breakdown: { 5: 10, 4: 3, 3: 1, 2: 0, 1: 0 },
  },
  seo: {
    title: "Deep Cleansing Shampoo | Шампунь глибокого очищення",
    description:
      "Шампунь глибокого очищення з екстрактом виноградних кісточок. Видаляє себум і стайлінг без пересушування.",
    keywords: ["шампунь глибокого очищення", "deep cleansing", "детокс шкіри голови"],
    ogImage: "/images/products/deep-cleansing-shampoo-250ml.jpg",
  },
};
