import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import type { Category } from "@/entities/category";

import { categoriesApi } from "@/shared/fakeApi";

export const fetchCategories = createAsyncThunk("categories/fetch", async () => {
  return await categoriesApi.getCategories();
});

interface CategoryState {
  items: Category[];
  status: "idle" | "loading" | "succeeded" | "failed";
}

const initialState: CategoryState = {
  items: [],
  status: "idle",
};

const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.items = action.payload;
        state.status = "succeeded";
      })
      .addCase(fetchCategories.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export const categoryReducer = categorySlice.reducer;
