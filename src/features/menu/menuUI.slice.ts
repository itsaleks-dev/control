import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type MegaMenuKey = "catalog" | "needs" | "condition";
export type MegaMenuType = MegaMenuKey | null;

interface MenuUIState {
  megaMenu: MegaMenuType;
}

const initialState: MenuUIState = {
  megaMenu: null,
};

const menuUISlice = createSlice({
  name: "menuUI",
  initialState,
  reducers: {
    openMegaMenu(state, action: PayloadAction<MegaMenuKey>) {
      state.megaMenu = action.payload;
    },
    closeMegaMenu(state) {
      state.megaMenu = null;
    },
    toggleMegaMenu(state, action: PayloadAction<MegaMenuKey>) {
      state.megaMenu = state.megaMenu === action.payload ? null : action.payload;
    },
  },
});

export const { openMegaMenu, closeMegaMenu, toggleMegaMenu } = menuUISlice.actions;
export const menuUIReducer = menuUISlice.reducer;
