import type { Category } from "./category.types";

export function createCategoryMaps(categories: Category[]) {
  const byId: Record<string, Category> = {};
  const bySlug: Record<string, Category> = {};

  for (const category of categories) {
    byId[category.id] = category;
    bySlug[category.slug] = category;
  }

  return { byId, bySlug };
}
