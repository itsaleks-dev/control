import type { Product } from "@/entities/products";
import { ProductVolume } from "@/entities/products";

export const PRODUCT_SCALP_ESSENCE_OILY: Product = {
  id: "prod-stimulating-scalp-essence-oily",
  code: "50218",
  name: "СТИМУЛЮЮЧА ЕСЕНЦІЯ ДЛЯ ЖИРНОЇ ШКІРИ ГОЛОВИ STIMULATION SCALP ESSENCE",
  nameEn: "STIMULATION SCALP ESSENCE",
  nameUa: "СТИМУЛЮЮЧА ЕСЕНЦІЯ ДЛЯ ЖИРНОЇ ШКІРИ ГОЛОВИ",
  slug: "stimulating-scalp-essence-oily",
  categoryId: "medical",
  gallery: [
    {
      type: "image",
      url: "/images/products/stimulating-scalp-essence-for-oily-scalp-150ml.jpg",
      alt: "Stimulating Scalp Essence for Oily Scalp 150 мл",
      isPrimary: true,
    },
  ],
  shortDescription:
    "Незмивна есенція для жирної шкіри голови з протизапальною дією. Регулює себум, знімає свербіж і відновлює баланс.",
  description: `Стимулююча есенція для шкіри голови спеціально створена для жирної та схильної до жирності шкіри.
Її протизапальна формула дарує приємне відчуття прохолоди, швидко вбирається й не залишає важкості. Засіб заспокоює подразнені ділянки, регулює вироблення себуму та підтримує природний баланс шкіри голови. Ідеальна як щоденний догляд або як додатковий засіб між миттям голови.`,
  howToUse:
    "Розпиліть достатню кількість засобу на вологу або суху шкіру голови, ніжно помасажуйте до повного вбирання, не змивайте. Використовуйте щоденно за потреби.",
  effects:
    "Регуляція себуму, зняття свербежу, протизапальний ефект, відновлення балансу шкіри голови.",
  ingredients:
    "AQUA, PEG-40 HYDROGENATED CASTOR OIL LUCSEI, BUTANEDIOL, GLYCERIN, MANNITOL, TETRASELMIS SUECICA EXTRACT, SODIUM BENZOATE, LACTIC ACID, POTASSIUM SORBATE, PHENOXYETHANOL, SODIUM BENZOATE, RHAMNOSE, ALLANTOIN, TRIDECETH-9, PEG-5 ETHYLHEXANOATE, HYDROXYPHENYL, PROPAMIDOBENZOIC ACID, PANTHENOL, MENTHONE GLYCERIN ACETAL, MENTHOL, PARFUM, LINALOOL, CAMPHOR, LINALYL ACETATE, EUCALYPTUS GLOBULUS LEAF OIL, LIMONENE, HEXAMETHYLINDANOPYRAN, TERPINEOL, PINENE.",
  basePrice: 1418,
  volumes: [
    {
      value: ProductVolume.V150,
      label: "150 мл",
      price: 1418,
      inStock: true,
      unit: "ml",
      image: "/images/products/stimulating-scalp-essence-for-oily-scalp-150ml.jpg",
    },
  ],
  tags: ["жирна шкіра голови", "лупа", "свербіж", "лікувальна есенція", "баланс шкіри голови"],
  isNew: true,
  isBestseller: false,
  isActive: true,
  reviewStats: {
    rating: 4.3,
    count: 5,
    breakdown: { 5: 3, 4: 1, 3: 1, 2: 0, 1: 0 },
  },
  seo: {
    title: "Stimulating Scalp Essence for Oily Scalp | Есенція для жирної шкіри голови",
    description:
      "Незмивна есенція для жирної шкіри голови з протизапальною дією. Регулює себум, знімає свербіж та відновлює баланс.",
    keywords: [
      "жирна шкіра голови",
      "есенція для шкіри голови",
      "лікування лупи",
      "регуляція себуму",
    ],
    ogImage: "/images/products/stimulating-scalp-essence-for-oily-scalp-150ml.jpg",
  },
};
