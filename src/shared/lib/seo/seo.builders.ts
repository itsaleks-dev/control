import type { Product } from "@/entities/products";

import type { SeoMeta } from "./seo.types";

export const buildHomeSeo = (): SeoMeta => ({
  title: "NEWSHA — професійна косметика для волосся",
  description: "Купити професійну косметику NEWSHA з доставкою по Україні",
  canonical: "https://newsha.ua",
});

export const buildProductSeo = (product: Product): SeoMeta => ({
  title: `${product.name} — купити NEWSHA`,
  description: product.shortDescription ?? product.description.slice(0, 160),
  canonical: `https://newsha.ua/products/${product.slug}`,
  ...(product.image && { image: product.image }),
});
