import type { SeoMeta } from "./seo.types";

export const buildSearchSeo = (query: string): SeoMeta => ({
  title: `Пошук: ${query} — NEWSHA`,
  description: `Результати пошуку "${query}" в каталозі NEWSHA`,
  canonical: `https://newsha.ua/search?q=${encodeURIComponent(query)}`,
});
