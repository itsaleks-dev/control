import type { Product } from "@/entities/products";
import { mockProduct } from "./product.mock";
import type { CatalogCategorySlug } from "@/entities/category";

const db: Record<string, Product> = {};

function register(product: Product) {
  db[product.id] = product;
  return product;
}

export const mockProductsApi = {
  create(category: CatalogCategorySlug, overrides?: Partial<Product>) {
    const p = mockProduct(category, overrides);
    return register(p);
  },

  getById(id: string): Product | null {
    return db[id] ?? null;
  },

  getAll(): Product[] {
    return Object.values(db);
  },

  clear() {
    Object.keys(db).forEach((k) => delete db[k]);
  },
};
