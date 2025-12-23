import type { Category } from "@/entities";

let idCounter = 1;

export function mockCategory(overrides: Partial<Category> = {}): Category {
  const name = overrides.name ?? "Test Category";

  return {
    id: overrides.id ?? `cat-${idCounter++}`,
    name,
    slug: overrides.slug ?? name.toLowerCase().replace(/\s+/g, "-"),
    isActive: overrides.isActive ?? true,
    order: overrides.order ?? 1,
    parentId: overrides.parentId ?? null,
    image: overrides.image,
    description: overrides.description,
    ...overrides,
  };
}
