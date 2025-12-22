import { LocalSearchRepository } from "@/features/search/infrastructure";
import { createSearchProductsUseCase } from "@/features/search/domain";
import type { SearchParams, SearchResult } from "@/features/search/domain";

import type { Product } from "@/entities";

export function createSearchService() {
  return {
    async searchProducts(products: Product[], params: SearchParams): Promise<SearchResult[]> {
      const repository = new LocalSearchRepository(products);
      const useCase = createSearchProductsUseCase(repository);

      return useCase(params);
    },
  };
}
