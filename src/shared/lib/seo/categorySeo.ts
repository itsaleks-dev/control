import type { Category } from "@/entities/category";

import type { SeoMeta } from "./seo.types";

export const buildCategorySeo = (category: Category): SeoMeta => ({
  title: `${category.name} — професійна косметика NEWSHA`,
  description: category.description ?? `Купити ${category.name} NEWSHA з доставкою по Україні`,
  canonical: `https://newsha.ua/catalog/${category.slug}`,
  ...(category.image && { image: category.image }),
});
