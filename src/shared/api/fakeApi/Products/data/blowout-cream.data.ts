import type { Product } from "@/entities/products";
import { ProductVolume } from "@/entities/products";

export const PRODUCT_BLOWOUT_CREAM: Product = {
  id: "prod-blowout-cream",
  code: "28718 / 28582",
  name: "Крем термозахист Blowout Cream",
  nameEn: "BLOWOUT CREAM",
  nameUa: "КРЕМ ТЕРМОЗАХИСТ",
  slug: "blowout-cream",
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
    "Крем для укладки з ефектом швидкого висихання, термозахистом і живильною олією лісового горіха – для гладкого фінішу.",
  description: `Крем для укладки з термозахистом і ефектом швидкого висихання Blowout Cream – ваш найкращий помічник при укладці феном!
    Інноваційна формула захищає волосся від надмірного нагрівання, пом’якшує і розгладжує структуру волосся і протистоїть неприємному пушінню. Але це ще не все: легкий, термічно активований крем також вражає своїм надійним ефектом швидкого висихання.
    Натуральна олія лісового горіха протидіє пушінню і є секретним інгредієнтом цього термозахисного крему. Вона активізується під впливом тепла і надає волоссю гладку і шовковисту структуру з хорошою фіксацією.
    
    ПЕРЕВАГИ:
    • Легкий, термічно активований крем для укладки та швидкого сушіння феном
    • Захищає волосся при термічній укладці і забезпечує інтенсивне зволоження
    • Збільшує стійкість укладки
    • Розгладжує і пом’якшує структуру волосся
    • Усуває пухнастість і неслухняність волосся, не обтяжуючи його
    • Захист для хімічно обробленого волосся
    • Підходить для всіх типів волосся
    • Для здорового, сяючого волосся`,
  howToUse:
    "Ретельно розподіліть невелику кількість по вологому волоссю долонями. Для отримання шовковистого результату сушки феном рівномірно висушіть волосся секція за секцією.",
  effects: "Термозахист, гладкість, блиск, контроль пухнастості, скорочення часу сушіння.",
  ingredients:
    "AQUA (WATER), DIMETHICONE, PHENYL TRIMETHICONE, CETEARYL ALCOHOL, CETYL ALCOHOL, BEHENTRIMONIUM CHLORIDE, GLYCERIN, BIS-CETEARYL AMODIMETHICONE, LAURETH-4, FRAGRANCE/PARFUM, POLYQUATERNIUM-11, PHENOXYETHANOL, PANTHENOL, JUGLANS REGIA (WALNUT) SEED OIL, VACCINIUM MACROCARPON (CRANBERRY) SEED OIL, CORYLUS AMERICANA (HAZELNUT) SEED OIL, CITRIC ACID, CAPRYLYL GLYCOL.",
  basePrice: 575,
  baseOldPrice: undefined,
  volumes: [
    {
      value: ProductVolume.V50,
      label: "50 мл",
      price: 575,
      inStock: true,
      stock: 20,
      unit: "ml",
      image: "/images/products/blowout-cream-50ml.jpg",
    },
    {
      value: ProductVolume.V125,
      label: "125 мл",
      price: 1421,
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
    title: "Крем термозахист BLOWOUT CREAM | NEWHA",
    description:
      "Легкий крем з термозахистом і ефектом швидкого висихання для гладкого, сяючого волосся без пухнастості.",
    keywords: ["крем термозахист", "blowout cream", "термозахист фен", "захист волосся від тепла"],
    ogImage: "/images/products/blowout-cream-50ml.jpg",
  },
};
