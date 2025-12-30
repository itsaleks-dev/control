import { createSlice } from "@reduxjs/toolkit";

import type { CartItem } from "@/entities/cart";

import { fetchCart, addToCart, removeFromCart, clearCart } from "./cart.thunks";

interface CartState {
  items: CartItem[];
  status: "idle" | "loading";
}

const initialState: CartState = {
  items: [],
  status: "idle",
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.items = action.payload;
        state.status = "idle";
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(clearCart.fulfilled, (state, action) => {
        state.items = action.payload;
      });
  },
});

export const cartReducer = cartSlice.reducer;
