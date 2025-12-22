import type { Category } from "./category.types";

export function slugifyCategory(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9а-щьюяґєії]+/gi, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function ensureUniqueCategorySlug(slug: string, list: Category[], excludeId?: string): void {
  const exists = list.some((c) => c.slug === slug && c.id !== excludeId);

  if (exists) {
    throw new Error("Slug вже використовується");
  }
}
