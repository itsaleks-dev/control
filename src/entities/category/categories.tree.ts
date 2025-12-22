import type { Category, CategoryNode } from "./category.types";

export function buildCategoryTree(
  categories: Category[],
  parentId: string | null = null,
): CategoryNode[] {
  return categories
    .filter((c) => (c.parentId ?? null) === parentId)
    .sort((a, b) => a.order - b.order)
    .map((category) => ({
      ...category,
      children: buildCategoryTree(categories, category.id),
    }));
}
