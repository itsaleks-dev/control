import { createAsyncThunk } from "@reduxjs/toolkit";

import { restoreSession } from "@/features/auth/model";
import { fetchCart } from "@/features/cart/model";

export const initializeApp = createAsyncThunk("app/initialize", async (_, { dispatch }) => {
  await dispatch(restoreSession()).unwrap();

  await dispatch(fetchCart());
});
