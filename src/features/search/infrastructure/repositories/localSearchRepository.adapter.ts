import type { SearchRepository, SearchParams } from "@/features/search/domain";
import type { SearchVariationResult } from "@/features/search/domain";

import type { Product } from "@/entities";

export class LocalSearchRepository implements SearchRepository {
  constructor(private readonly products: Product[]) {}

  async search({ query, limit }: SearchParams): Promise<SearchVariationResult[]> {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const filtered = this.products.filter((p) => p.name.toLowerCase().includes(q));

    const variations: SearchVariationResult[] = [];

    for (const product of filtered) {
      for (const volume of product.volumes ?? []) {
        variations.push({
          id: `${product.id}-${volume.value}`,
          productId: product.id,
          name: product.name,
          slug: product.slug,
          image:
            product.gallery.find((g) => g.type === "image" && g.isPrimary)?.url ??
            product.gallery.find((g) => g.type === "image")?.url ??
            "",
          volume,
        });
      }
    }

    return limit ? variations.slice(0, limit) : variations;
  }
}
