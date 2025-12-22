import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface SearchState {
  isOpen: boolean;
  query: string;
}

const initialState: SearchState = {
  isOpen: false,
  query: "",
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    openSearch(state) {
      state.isOpen = true;
    },
    closeSearch(state) {
      state.isOpen = false;
      state.query = "";
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.query = action.payload;
    },
  },
});

export const { openSearch, closeSearch, setSearchQuery } = searchSlice.actions;
export const searchReducer = searchSlice.reducer;
