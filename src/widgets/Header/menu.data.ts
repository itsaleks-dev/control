import type { Category } from "@/entities/category";

const CATALOG_SLUGS = new Set([
  "shampoo-cleansing",
  "conditioners",
  "masks-treatment",
  "leave-in-care",
  "oils",
  "heat-protection",
  "medical-line",
  "styling",
  "color-masks",
  "travel-size",
  "body-care",
  "for-men",
  "tools-accessories",
  "gifts",
]);

export function buildCatalogMenu(categories: Category[]) {
  return categories
    .filter((c) => CATALOG_SLUGS.has(c.slug))
    .sort((a, b) => a.order - b.order)
    .map((c) => ({ slug: c.slug, name: c.name }));
}

export function buildNeedsMenu(categories: Category[]) {
  const needsRoot = categories.find((c) => c.slug === "needs");
  if (!needsRoot) return [];

  const groups = categories.filter((c) => c.parentId === needsRoot.id);

  return groups.map((group) => ({
    label: group.name,
    items: categories
      .filter((c) => c.parentId === group.id)
      .sort((a, b) => a.order - b.order)
      .map((c) => ({ slug: c.slug, name: c.name })),
  }));
}

export function buildConditionMenu(categories: Category[]) {
  const root = categories.find((c) => c.slug === "condition");
  if (!root) return [];

  const groups = categories.filter((c) => c.parentId === root.id);

  return groups.map((group) => ({
    label: group.name,
    items: categories
      .filter((c) => c.parentId === group.id)
      .sort((a, b) => a.order - b.order)
      .map((c) => ({ slug: c.slug, name: c.name })),
  }));
}
