import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { ProductPreview } from "@/entities/products";

import type { ProductState } from "@/features/products/domain";
import { toPreview } from "@/features/products/domain";

import { PRODUCTS_API_MESSAGES } from "@/features/products/config";

import {
  fetchProducts,
  fetchProductById,
  searchProducts,
  createProductThunk,
  updateProductThunk,
  deleteProductThunk,
  type FetchProductsResponse,
} from "./product.thunks";

const initialState: ProductState = {
  items: [],
  full: [],
  selected: null,
  pagination: {
    page: 1,
    limit: 20,

    total: 0,
    totalPages: 1,
    hasNext: false,
    hasPrev: false,
  },
  status: "idle",
  error: null,
};

export const productSlice = createSlice({
  name: "products",
  initialState,

  reducers: {
    clearSelected(state) {
      state.selected = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action: PayloadAction<FetchProductsResponse>) => {
        state.status = "succeeded";
        state.full = action.payload.full;
        state.items = action.payload.page.data;
        state.pagination = action.payload.page.meta;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? PRODUCTS_API_MESSAGES.PRODUCTS_LOAD_ERROR;
      });

    builder
      .addCase(fetchProductById.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.selected = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? PRODUCTS_API_MESSAGES.PRODUCT_FETCH_ERROR;
      });

    builder
      .addCase(searchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(searchProducts.fulfilled, (state, action: PayloadAction<ProductPreview[]>) => {
        state.status = "succeeded";
        state.items = action.payload;
        state.pagination = {
          page: 1,
          limit: action.payload.length,
          total: action.payload.length,
          totalPages: 1,
          hasNext: false,
          hasPrev: false,
        };
      })
      .addCase(searchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? PRODUCTS_API_MESSAGES.PRODUCT_SEARCH_ERROR;
      });

    builder.addCase(createProductThunk.fulfilled, (state, action) => {
      state.full.push(action.payload);
      state.items.push(toPreview(action.payload));
    });

    builder.addCase(updateProductThunk.fulfilled, (state, action) => {
      const updated = action.payload;

      state.full = state.full.map((p) => (p.id === updated.id ? updated : p));

      state.items = state.items.map((p) => (p.id === updated.id ? toPreview(updated) : p));

      if (state.selected?.id === updated.id) {
        state.selected = updated;
      }
    });

    builder.addCase(deleteProductThunk.fulfilled, (state, action) => {
      const id = action.payload;

      state.full = state.full.filter((p) => p.id !== id);
      state.items = state.items.filter((p) => p.id !== id);

      if (state.selected?.id === id) {
        state.selected = null;
      }
    });
  },
});

export const productReducer = productSlice.reducer;
export const { clearSelected } = productSlice.actions;
