import type { Product } from "@/entities/products";

export function applySearch(products: Product[], search?: string): Product[] {
  if (!search?.trim()) {
    return products.filter((p) => p.isActive);
  }

  const q = search.toLowerCase();

  return products.filter((p) => {
    if (!p.isActive) return false;

    return (
      p.name.toLowerCase().includes(q) ||
      p.code.toLowerCase().includes(q) ||
      p.shortDescription?.toLowerCase().includes(q)
    );
  });
}
