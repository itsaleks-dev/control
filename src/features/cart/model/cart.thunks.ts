import { createAsyncThunk } from "@reduxjs/toolkit";

import type { CartItem } from "@/entities";
import { appServices } from "@/app/services/app.service";

export const fetchCart = createAsyncThunk<CartItem[]>("cart/fetchCart", () =>
  appServices.cart.fetchCart(),
);

export const addToCart = createAsyncThunk<
  CartItem[],
  { productId: string; volumeValue: number; qty: number }
>("cart/addToCard", (payload) => appServices.cart.addToCart(payload));

export const removeFromCart = createAsyncThunk<
  CartItem[],
  { productId: string; volumeValue: number }
>("cart/removeFromCart", (payload) => appServices.cart.removeFromCart(payload));

export const clearCart = createAsyncThunk<CartItem[]>("cart/clearCart", () =>
  appServices.cart.clearCart(),
);
