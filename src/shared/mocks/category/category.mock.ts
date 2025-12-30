import type { Category } from "@/entities/category";

let idCounter = 1;

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

export function mockCategory(overrides: Partial<Category> = {}): Category {
  const name = overrides.name ?? `Category ${idCounter}`;
  const id = overrides.id ?? `cat-${idCounter++}`;

  return {
    id,
    name,
    slug: overrides.slug ?? slugify(name),
    isActive: overrides.isActive ?? true,
    order: overrides.order ?? idCounter,
    parentId: overrides.parentId ?? null,
    ...(overrides.image !== undefined && { image: overrides.image }),
    ...(overrides.description !== undefined && { description: overrides.description }),
  };
}
