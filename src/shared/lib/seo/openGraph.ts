import type { SeoMeta } from "./seo.types";

export type OpenGraphMeta = {
  title: string;
  description: string;
  url: string;
  image?: string;
};

export const buildOpenGraph = (meta: SeoMeta): OpenGraphMeta => ({
  title: meta.title,
  description: meta.description,
  url: meta.canonical || window.location.href,
  ...(meta.image && { image: meta.image }),
});
