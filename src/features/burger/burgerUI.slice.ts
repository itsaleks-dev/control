import { createSlice } from "@reduxjs/toolkit";

export interface BurgerUIState {
  open: boolean;
}

const initialState: BurgerUIState = {
  open: false,
};

const burgerUISlice = createSlice({
  name: "burgerUI",
  initialState,
  reducers: {
    openBurger(state) {
      state.open = true;
    },
    closeBurger(state) {
      state.open = false;
    },
    toggleBurger(state) {
      state.open = !state.open;
    },
  },
});

export const { openBurger, closeBurger, toggleBurger } = burgerUISlice.actions;
export const burgerUIReducer = burgerUISlice.reducer;
