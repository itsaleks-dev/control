import type { Product } from "@/entities/products";
import { ProductVolume } from "@/entities/products";

export const PRODUCT_COLOR_MASQUE_BERRY: Product = {
  id: "prod-color-masque-berry-burgundy",
  code: "2915011 / 29150011",
  name: "КОЛЬОРОВА МАСКА BERRY BURGUNDY",
  nameEn: "COLOR MASQUE BERRY BURGUNDY",
  nameUa: "КОЛЬОРОВА МАСКА",
  slug: "color-masque-berry-burgundy",
  categoryId: "color-masks",
  gallery: [
    {
      type: "image",
      url: "/images/products/color-masque-berry-burgundy-150ml.png",
      alt: "Кольорова маска Berry Burgundy 150 мл",
      isPrimary: true,
    },
    {
      type: "image",
      url: "/images/products/color-masque-berry-burgundy-500ml.jpg",
      alt: "Кольорова маска Berry Burgundy 500 мл",
      isPrimary: false,
    },
  ],
  shortDescription:
    "Кольорова маска для тонування волосся у відтінок Бургундські ягоди з інтенсивним доглядовим комплексом.",
  description: `Кольорова маска Berry Burgundy (Бургундські ягоди) підходить для світлого та темного волосся.
Світле волосся набуває виразно фіолетово-ягідного вигляду. Чим темніше початковий тон, тим інтенсивніше благородне фіолетове мерехтіння. Berry Burgundy надає кожному кольору волосся фіолетово-ягідний відтінок!
Світло-русяве волосся набуває більш насиченого фіолетового ягідного відтінку. Berry Burgundy створює фіолетові відблиски на світлому та середньому каштановому волоссі.

Збагачена доглядовим комплексом NEWSHA, маска доглядає і зміцнює структуру волосся:
• Кератин зміцнює волосся зсередини і захищає його поверхню.
• Пантенол інтенсивно зволожує волосся і надає йому еластичність.
• Пшеничний протеїн обволікає волосся як захисна оболонка і надає йому еластичність і силу.
• Соєвий протеїн зміцнює структуру волосся, роблячи його сильним і здоровим.
• Амінокислоти пшениці виступають додатковою порцією захисту і догляду та ідеально завершують доглядовий комплекс NEWSHA Care.

Кольорова маска не зафарбовує сивину, а тимчасово маскує її, надаючи волоссю більш рівномірний відтінок.`,
  howToUse:
    "Для підготовки волосся до тонування вимийте його шампунем. Рівномірно нанесіть маску на підсушене рушником волосся, прочешіть гребінцем з великими зубцями, залиште на 15–30 хвилин залежно від бажаної інтенсивності, потім ретельно змийте.",
  effects:
    "Надає волоссю фіолетово-ягідний відтінок, надає сяйво, забезпечує інтенсивний догляд і м’якість.",
  ingredients:
    "Формула містить комплекс доглядових інгредієнтів NEWSHA: кератин, пантенол, пшеничний протеїн, соєвий протеїн, амінокислоти пшениці та чисті кольорові пігменти (детальний INCI склад додається в реальному продукті).",
  basePrice: 917,
  volumes: [
    {
      value: ProductVolume.V150,
      label: "150 мл",
      price: 917,
      inStock: true,
      unit: "ml",
      image: "/images/products/color-masque-berry-burgundy-150ml.png",
    },
    {
      value: ProductVolume.V500,
      label: "500 мл",
      price: 2552,
      inStock: true,
      unit: "ml",
      image: "/images/products/color-masque-berry-burgundy-500ml.jpg",
    },
  ],
  tags: ["тонуюча маска", "збереження кольору", "блиск", "фіолетовий відтінок", "dryness"],
  isNew: false,
  isBestseller: false,
  isActive: true,
  reviewStats: {
    rating: 4.7,
    count: 8,
    breakdown: { 5: 6, 4: 2, 3: 0, 2: 0, 1: 0 },
  },
  seo: {
    title: "Кольорова маска Berry Burgundy | Тонуюча маска NEWHA",
    description:
      "Кольорова маска Berry Burgundy надає волоссю фіолетово-ягідний відтінок і забезпечує інтенсивний догляд.",
    keywords: [
      "тонуюча маска",
      "berry burgundy",
      "бургундські ягоди",
      "кольорова маска для волосся",
    ],
    ogImage: "/images/products/color-masque-berry-burgundy-150ml.jpg",
  },
};
