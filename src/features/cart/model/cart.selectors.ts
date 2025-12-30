import { createSelector } from "@reduxjs/toolkit";

import type { RootState } from "@/app/store";

import { selectProductPreviews } from "@/features/products";

const selectCartState = (state: RootState) => state.cart;

export const selectCartItems = createSelector([selectCartState], (cart) => cart.items);

export const selectCartCount = createSelector([selectCartItems], (items) =>
  items.reduce((sum, i) => sum + i.qty, 0),
);

const selectProductsMap = createSelector(
  [selectProductPreviews],
  (products) => new Map(products.map((p) => [p.id, p])),
);

export const selectCartItemsDetailed = createSelector(
  [selectCartItems, selectProductsMap],
  (items, productsMap) =>
    items.map((item) => {
      const product = productsMap.get(item.productId);
      const volume = product?.volumes?.find((v) => v.value === item.volumeValue);

      const unitPrice = volume?.price ?? product?.price ?? 0;

      return {
        item,
        product,
        volume,
        unitPrice,
        totalPrice: unitPrice * item.qty,
      };
    }),
);

export const selectCartTotal = createSelector([selectCartItemsDetailed], (rows) =>
  rows.reduce((sum, r) => sum + r.totalPrice, 0),
);
