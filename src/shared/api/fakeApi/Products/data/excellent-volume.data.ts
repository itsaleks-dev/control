import type { Product } from "@/entities/products";
import { ProductVolume } from "@/entities/products";

export const PRODUCT_EXCELLENT_VOLUME_MASQUE: Product = {
  id: "prod-excellent-volume-masque",
  code: "28543 / 28544",
  name: "МАСКА ВИНЯТКОВИЙ ОБ’ЄМ EXCELLENT VOLUME MASQUE",
  nameEn: "EXCELLENT VOLUME MASQUE",
  nameUa: "МАСКА ВИНЯТКОВИЙ ОБ’ЄМ",
  slug: "excellent-volume-masque",
  categoryId: "masks-treatment",
  gallery: [
    {
      type: "image",
      url: "/images/products/excellent-volume-masque-150ml.jpg",
      alt: "Excellent Volume Masque 150 мл",
      isPrimary: true,
    },
    {
      type: "image",
      url: "/images/products/excellent-volume-masque-500ml.jpg",
      alt: "Excellent Volume Masque 500 мл",
      isPrimary: false,
    },
  ],
  shortDescription:
    "Маска для прикореневого об’єму, густоти і фіксації – з екстрактом кореня маніока.",
  description: `Маска NEWSHA Excellent Volume Masque для прикореневого об’єму з силою кореня маніока дарує волоссю додатковий об’єм, густоту і текстуру.
Маска має стайлінговий ефект, тому ідеально підходить для додання об’єму перед укладкою феном. Також підходить для кучерявого волосся.

Маска містить цінні екстракти кореня маніока. Цей інгредієнт завдяки вмісту вітамінів В, С і К має стимулюючу і відновлюючу дію на клітини. Мінерали (цинк та залізо) оптимально зміцнюють волосяні фолікули і забезпечують інтенсивний ріст волосся. Може запобігати ламкості та випадінню.

ПЕРЕВАГИ:
• Маска для додання прикореневого об’єму, густоти і фіксації
• Ідеально підходить для тонкого волосся
• Надає текстуру і підтримку укладки`,
  howToUse:
    "Нанесіть маску лише на прикореневу зону (2–4 см), залиште на 5–10 хвилин, потім змийте і обовʼязково використайте кондиціонер. Не рекомендується наносити на довжину.",
  effects: "Прикореневий об’єм, густота, текстура, зміцнення волосся завдяки кореню маніока.",
  ingredients:
    "AQUA (WATER), CAPRYLIC/CAPRIC TRIGLYCERIDE, GLYCERIN, SORBITOL, GLYCERYL STEARATE SE, TAPIOCA STARCH, STEARYL ALCOHOL, ETHYLHEXYLGLYCERIN, GLYCERYL STEARATE CITRATE, SILICA, POLYMETHYLSILSESQUIOXANE, SODIUM ACRYLATES CROSSPOLYMER-2, SODIUM STEAROYL LACTYLATE, PROPANEDIOL, CAPRYLYL GLYCOL, MICA, BENZYL GLYCOL, LACTIC ACID, CAPRYLHYDROXAMIC ACID, RASPBERRY KETONE, PARFUM (FRAGRANCE), BENZYL SALICYLATE, CI 77891 (TITANIUM DIOXIDE).",
  basePrice: 1745,
  volumes: [
    {
      value: ProductVolume.V150,
      label: "150 мл",
      price: 1745,
      inStock: true,
      unit: "ml",
      image: "/images/products/excellent-volume-masque-150ml.jpg",
    },
    {
      value: ProductVolume.V500,
      label: "500 мл",
      price: 3396,
      inStock: true,
      unit: "ml",
      image: "/images/products/excellent-volume-masque-500ml.jpg",
    },
  ],
  tags: ["об’єм", "стимуляція росту", "маска для тонкого волосся"],
  isNew: true,
  isBestseller: false,
  isActive: true,
  reviewStats: {
    rating: 4.4,
    count: 7,
    breakdown: { 5: 4, 4: 2, 3: 1, 2: 0, 1: 0 },
  },
  seo: {
    title: "Excellent Volume Masque | Маска для прикореневого об’єму",
    description:
      "Маска для прикореневого об’єму з екстрактом кореня маніока. Дає густоту, текстуру та підтримку укладки.",
    keywords: ["маска для обʼєму", "volume masque", "прикореневий обʼєм", "тонке волосся"],
    ogImage: "/images/products/excellent-volume-masque-150ml.jpg",
  },
};
