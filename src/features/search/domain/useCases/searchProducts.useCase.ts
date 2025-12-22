import type { SearchRepository, SearchParams, SearchResult } from "../types";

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
