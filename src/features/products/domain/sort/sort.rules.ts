import type { ProductPreview } from "@/entities/products";

import type { ProductSort } from "./sort.types";

export function applyProductSort(products: ProductPreview[], sort: ProductSort): ProductPreview[] {
  const copy = [...products];

  switch (sort) {
    case "price_asc":
      return copy.sort((a, b) => a.price - b.price);

    case "price_desc":
      return copy.sort((a, b) => b.price - a.price);

    case "popular":
      return copy.sort((a, b) => (b.reviewsCount ?? 0) - (a.reviewsCount ?? 0));

    case "new":
      return copy.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));

    default:
      return copy;
  }
}
