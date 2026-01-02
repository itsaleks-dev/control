import type { SeoMeta } from "./seo.types";

export function buildTwitter(meta: SeoMeta) {
  return {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
    ...(meta.image && { image: meta.image }),
  };
}
