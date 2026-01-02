import type { SearchRepository, SearchParams, SearchResult } from "@/features/search/domain";

import { analyticsApi } from "@/shared/lib/analytics/analytics.api";

function isMeaningfulSearch(query: string) {
  if (query.length < 2) return false;
  if (/^[\d\s]+$/.test(query)) return false;
  return true;
}

export type SearchProductsUseCase = (params: SearchParams) => Promise<SearchResult[]>;

export function createSearchProductsUseCase(repository: SearchRepository): SearchProductsUseCase {
  return async ({ query, limit = 20 }) => {
    const trimmed = query.trim().toLowerCase();

    if (!isMeaningfulSearch(trimmed)) return [];

    analyticsApi.search(trimmed);

    return repository.search({
      query: trimmed,
      limit,
    });
  };
}
