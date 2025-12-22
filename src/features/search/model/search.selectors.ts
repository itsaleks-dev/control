import type { RootState } from "@/app/store";

export const selectSearchState = (state: RootState) => state.search;
export const selectIsSearchOpen = (state: RootState) => state.search.isOpen;
export const selectSearchQuery = (state: RootState) => state.search.query;
