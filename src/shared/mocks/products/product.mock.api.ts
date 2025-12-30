import { productsDB } from "./products.db";
import { mockProduct } from "./product.mock";

import type { Product } from "@/entities/products";
import type { CatalogCategorySlug } from "@/entities/category";

function register(product: Product) {
  productsDB[product.id] = product;
  return product;
}

export const mockProductsApi = {
  create(category: CatalogCategorySlug, overrides?: Partial<Product>) {
    return register(mockProduct(category, overrides));
  },

  getById(id: string): Product | null {
    return productsDB[id] ?? null;
  },

  getAll(): Product[] {
    return Object.values(productsDB);
  },

  clear() {
    Object.keys(productsDB).forEach((k) => delete productsDB[k]);
  },
};
