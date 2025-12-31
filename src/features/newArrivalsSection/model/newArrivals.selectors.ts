import { createSelector } from "@reduxjs/toolkit";

import { selectProductPreviews } from "@/features/products/model";

export const selectNewArrivals = createSelector([selectProductPreviews], (products) =>
  products.filter((p) => p.isNew).slice(0, 4),
);
