import { ProductVolume, type ProductVolumeOption } from "@/entities/products";
import type { Product, ProductGallery } from "@/entities/products";
import { enrichProductWithAutoTags } from "@/entities/products";
import { generateVolumeLabel } from "@/entities/products";

import type { CatalogCategorySlug } from "@/entities/category";
import { MOCK_PRODUCT_TEXT } from "./product.mock.text";

let productCounter = 1;

const random = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

const pick = <T>(arr: readonly T[]) => arr[Math.floor(Math.random() * arr.length)];

function mockVolume(value: ProductVolume, basePrice: number): ProductVolumeOption {
  const price = basePrice + random(0, 60);
  const oldPrice = Math.random() > 0.7 ? price + random(40, 120) : undefined;

  return {
    value,
    label: generateVolumeLabel(value, "ml"),
    price,
    oldPrice,
    inStock: Math.random() > 0.05,
    stock: random(1, 120),
    unit: "ml",
    discountPercent: oldPrice ? Math.round(((oldPrice - price) / oldPrice) * 100) : undefined,
  };
}

function mockGallery(slug: string): ProductGallery {
  return [
    { type: "image", url: `/images/products/${slug}.webp`, isPrimary: true },
    { type: "image", url: `/images/products/${slug}-2.webp` },
    { type: "image", url: `/images/products/${slug}-3.webp` },
  ];
}

function mockReviews() {
  const count = random(3, 180);
  const five = random(0, count);

  return {
    rating: +(4 + Math.random()).toFixed(2),
    count,
    breakdown: {
      5: five,
      4: random(0, count - five),
      3: random(0, 10),
      2: random(0, 5),
      1: random(0, 3),
    },
  };
}

export function mockProduct(
  category: CatalogCategorySlug,
  overrides: Partial<Product> = {},
): Product {
  const id = overrides.id ?? `p-${productCounter++}`;
  const name = overrides.name ?? `NEWSHA Hair Product ${productCounter}`;
  const slug = overrides.slug ?? name.toLowerCase().replace(/\s+/g, "-");

  const basePrice = overrides.basePrice ?? random(220, 680);

  const volumes =
    overrides.volumes ??
    [ProductVolume.V80, ProductVolume.V250, ProductVolume.V500].map((v) =>
      mockVolume(v, basePrice),
    );

  const shortDescription = pick(MOCK_PRODUCT_TEXT.SHORT_DESCRIPTIONS);
  const description = pick(MOCK_PRODUCT_TEXT.DESCRIPTIONS);
  const howToUse = pick(MOCK_PRODUCT_TEXT.HOW_TO_USE);
  const effects = pick(MOCK_PRODUCT_TEXT.EFFECTS);
  const ingredients = pick(MOCK_PRODUCT_TEXT.INGREDIENTS);

  const product: Product = {
    id,
    code: `NH-${id}`,
    name,
    nameEn: name,
    nameUa: name,
    slug,
    categoryId: category,

    gallery: mockGallery(slug),
    image: `/images/products/${slug}.webp`,

    basePrice,
    baseOldPrice: basePrice + random(40, 120),

    shortDescription,
    description,
    howToUse,
    effects,
    ingredients,

    volumes,
    isNew: Math.random() > 0.7,
    isBestseller: Math.random() > 0.6,
    isActive: true,
    reviewStats: mockReviews(),

    seo: {
      title: name,
      description: `Купити ${name} з доставкою по Україні`,
      keywords: [...MOCK_PRODUCT_TEXT.SEO_KEYWORDS],
      ogImage: `/images/products/${slug}.webp`,
    },

    tags: ["newsha", "hair"],
  };

  return enrichProductWithAutoTags({ ...product, ...overrides });
}
