import type { SearchRepository, SearchParams } from "@/features/search/domain";
import type { SearchResult } from "@/features/search/domain";

export type SearchProductsUseCase = (params: SearchParams) => Promise<SearchResult[]>;

export function createSearchProductsUseCase(repository: SearchRepository): SearchProductsUseCase {
  return async ({ query, limit }) => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];

    return repository.search({
      query: trimmed,
      limit,
    });
  };
}
