import type { SearchVariationResult } from "./searchVariation.types";

export type SearchResult = SearchVariationResult;

export interface SearchParams {
  query: string;
  limit?: number;
}

export interface SearchRepository {
  search(params: SearchParams): Promise<SearchResult[]>;
}
