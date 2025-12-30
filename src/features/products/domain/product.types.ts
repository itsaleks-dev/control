import type { Product, ProductPreview } from "@/entities/products";

export type ProductStatus = "idle" | "loading" | "succeeded" | "failed";

export type ProductPaginationMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
};

export type ProductState = {
  items: ProductPreview[];
  full: Product[];
  selected: Product | null;
  pagination: ProductPaginationMeta;
  status: ProductStatus;
  error: string | null;
};
