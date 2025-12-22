import type { Product } from "@/entities/products";
import { ProductVolume } from "@/entities/products";

export const PRODUCT_DAILY_WEIGHTLESS: Product = {
  id: "prod-daily-weightless-conditioner",
  code: "28558 / 28557",
  name: "КОНДИЦІОНЕР ЩОДЕННИЙ НЕВАГОМИЙ DAILY WEIGHTLESS CONDITIONER",
  nameEn: "DAILY WEIGHTLESS CONDITIONER",
  nameUa: "КОНДИЦІОНЕР ЩОДЕННИЙ НЕВАГОМИЙ",
  slug: "daily-weightless-conditioner",
  categoryId: "conditioners",
  gallery: [
    {
      type: "image",
      url: "/images/products/daily-weightless-conditioner-250ml.jpg",
      alt: "Daily Weightless Conditioner 250 мл",
      isPrimary: true,
    },
    {
      type: "image",
      url: "/images/products/daily-weightless-conditioner-80ml.jpg",
      alt: "Daily Weightless Conditioner 80 мл",
      isPrimary: false,
    },
  ],
  shortDescription:
    "Легкий зволожуючий кондиціонер для тонкого та нормального волосся без обтяження. Ідеальна м’якість та блиск.",
  description: `Кондиціонер NEWSHA Daily Weightless Conditioner є ідеальним доповненням до щоденного миття волосся. Екстракт насіння жожоба, що міститься в ньому, зволожує волосся та запобігає ламкості. В результаті волосся стає неймовірно м’яким і легким для розчісування.

Легка кремова формула кондиціонеру не обтяжує та ідеально підходить для нормального та тонкого волосся, даруючи волоссю невагомість і еластичність.

ПЕРЕВАГИ:
• Легка кремова формула
• Пом’якшує волосся та надає еластичність
• Підходить для тонкого і нормального типів волосся
• Легке розчісування

АКТИВНИЙ ІНГРЕДІЄНТ:
Ключовий інгредієнт – насіння жожоба, природний пом’якшувач, який утримує необхідний рівень зволоженості волосся, зменшуючи його ламкість. Вітамін Е в складі поліпшує стан волосся, забезпечуючи комплексний догляд.

NEWSHA Daily Weightless Conditioner – це ваш щоденний елемент ритуалу краси, який робить волосся більш здоровим та шовковистим.`,
  howToUse:
    "Нанесіть кондиціонер на вимите шампунем і підсушене рушником волосся, рівномірно розподіліть по довжині та кінчиках, залиште на 2–3 хвилини, потім змийте.",
  effects: "Зволоження, м’якість, легке розчісування, еластичність без обтяження.",
  ingredients:
    "AQUA, CETEARYL ALCOHOL, STEARALKONIUM CHLORIDE, GLYCOL STEARATE, CETRIMONIUM CHLORIDE, PARFUM, PHENOXYETHANOL, VACCINIUM MACROCARPON (CRANBERRY) SEED OIL, CORYLUS AVELLANA (HAZELNUT) SEED OIL, JUGLANS REGIA (WALNUT) SEED OIL, HONEY/MEL/MIEL, LAURDIMONIUM HYDROXYPROPYL HYDROLYZED SOY PROTEIN, SIMMONDSIA CHINENSIS (JOJOBA) SEED OIL, PERSEA GRATISSIMA OIL, PANTHENOL, CINNAMIDOPROPYLTRIMONIUM CHLORIDE, TETRASODIUM EDTA, BENZYL ALCOHOL, POTASSIUM SORBATE, SODIUM BENZOATE, ALCOHOL, BUTYLENE GLYCOL, LINALOOL, HEXYL CINNAMAL, BENZYL SALICYLATE, IODOPROPYNYL BUTYLCARBAMATE, CITRIC ACID.",
  basePrice: 855,
  volumes: [
    {
      value: ProductVolume.V80,
      label: "80 мл",
      price: 855,
      inStock: true,
      unit: "ml",
      image: "/images/products/daily-weightless-conditioner-80ml.jpg",
    },
    {
      value: ProductVolume.V250,
      label: "250 мл",
      price: 1418,
      inStock: true,
      unit: "ml",
      image: "/images/products/daily-weightless-conditioner-250ml.jpg",
    },
  ],
  tags: ["кондиціонер", "зволоження", "легке розчісування", "тонке волосся"],
  isNew: false,
  isBestseller: true,
  isActive: true,
  reviewStats: {
    rating: 4.9,
    count: 18,
    breakdown: { 5: 16, 4: 2, 3: 0, 2: 0, 1: 0 },
  },
  seo: {
    title: "Daily Weightless Conditioner | Легкий кондиціонер для щоденного догляду",
    description:
      "Легкий зволожуючий кондиціонер для тонкого та нормального волосся без обтяження. Щоденна м’якість та блиск.",
    keywords: ["кондиціонер для тонкого волосся", "щоденний кондиціонер", "легкий кондиціонер"],
    ogImage: "/images/products/daily-weightless-conditioner-250ml.jpg",
  },
};
