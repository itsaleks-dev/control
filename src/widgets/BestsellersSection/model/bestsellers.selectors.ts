import { createSelector } from "@reduxjs/toolkit";

import { selectProductPreviews } from "@/features/products/model";

export const selectBestSellers = createSelector([selectProductPreviews], (products) =>
  products.filter((p) => p.isBestseller).slice(0, 4),
);
