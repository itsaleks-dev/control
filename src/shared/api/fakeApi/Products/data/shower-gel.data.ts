import type { Product } from "@/entities/products";
import { ProductVolume } from "@/entities/products";

export const PRODUCT_BODY_SHOWER_GEL: Product = {
  id: "prod-deep-hydrating-body-shower-gel",
  code: "28213 / 28214",
  name: "ГЕЛЬ ДЛЯ ДУШУ ЗВОЛОЖУЮЧИЙ DEEP HYDRATING BODY SHOWER GEL",
  nameEn: "DEEP HYDRATING BODY SHOWER GEL",
  nameUa: "ГЕЛЬ ДЛЯ ДУШУ ЗВОЛОЖУЮЧИЙ",
  slug: "deep-hydrating-body-shower-gel",
  categoryId: "body-care",
  gallery: [
    {
      type: "image",
      url: "/images/products/deep-hydrating-body-shower-50ml.png",
      alt: "Deep Hydrating Body Shower Gel 50 мл",
      isPrimary: true,
    },
    {
      type: "image",
      url: "/images/products/deep-hydrating-body-shower-200ml.jpg",
      alt: "Deep Hydrating Body Shower Gel 200 мл",
      isPrimary: false,
    },
  ],
  shortDescription:
    "Зволожуючий гель для душу з молочними протеїнами, які пом’якшують шкіру тіла та роблять її еластичною й шовковистою.",
  description: `Наш популярний гель для душу перетворюється на розкішну піну, яка робить шкіру шовковистою і м’якою. Ніжний аромат має розслабляючу дію, а молочні протеїни ідеально балансують зволоженість шкіри.

Переваги:
• Ніжний догляд за тілом під час душу
• Пом’якшує шкіру і робить її шовковистою
• Підтримує баланс шкіри тіла

Ефект:
Молочні протеїни цінуються за ефект розгладження шкіри і роблять її більш еластичною і глибоко зволоженою.`,
  howToUse:
    "Нанесіть невелику кількість гелю на долоню, додайте воду, спіньте і нанесіть на вологу шкіру масажними рухами. Змийте водою.",
  effects: "Ніжне очищення, зволоження, м’якість і еластичність шкіри.",
  ingredients:
    "AQUA, DISODIUM EDTA, HYDROGENATED CASTOR OIL, SODIUM LAURETH SULFATE, AMMOUNIUM LAURYL SULFATE, GLYCOL DISTEARATE, DISODIUM LAURYL SULFOSUCCINATE, COCAMIDE DEA, COCOS NUCIFERA (COCONUT) OIL, JOJOBA OIL, SHEA BUTTER, COCAMIDOPROPYL BETAINE, SODIUM TAURINE COCOYL METHYLTAURATE, PPG-10 SORBITOL, SODIUM LAUROYL SARCOSINATE, CITRIC ACID, PHENOXYETHANOL, SODIUM BENZOATE, MACADAMIA AROMA, HYDROLYZED SERICIN.",
  basePrice: 346,
  volumes: [
    {
      value: ProductVolume.V50,
      label: "50 мл",
      price: 346,
      inStock: true,
      unit: "ml",
      image: "/images/products/deep-hydrating-body-shower-50ml.png",
    },
    {
      value: ProductVolume.V200,
      label: "200 мл",
      price: 920,
      inStock: true,
      unit: "ml",
      image: "/images/products/deep-hydrating-body-shower-200ml.jpg",
    },
  ],
  tags: ["гелі для душу", "зволоження шкіри", "догляд за тілом"],
  isNew: false,
  isBestseller: false,
  isActive: true,
  reviewStats: {
    rating: 4.5,
    count: 6,
    breakdown: { 5: 4, 4: 1, 3: 1, 2: 0, 1: 0 },
  },
  seo: {
    title: "Deep Hydrating Body Shower Gel | Зволожуючий гель для душу",
    description:
      "Зволожуючий гель для душу з молочними протеїнами. Ніжний догляд, шовковиста та еластична шкіра.",
    keywords: ["гель для душу", "зволожуючий гель", "догляд за тілом", "молочні протеїни"],
    ogImage: "/images/products/deep-hydrating-body-gel-200ml.jpg",
  },
};
