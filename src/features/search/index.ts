export { searchReducer, openSearch, closeSearch, setSearchQuery } from "./model/search.slice";

export { selectIsSearchOpen, selectSearchQuery, selectSearchState } from "./model/search.selectors";

export { SearchOverlay, useSearchOverlay, advancedSearchForm } from "./ui";

export type { SearchResult } from "./domain";
