import type { Category } from "@/entities/category";
import { slugifyCategory, ensureUniqueCategorySlug } from "@/entities/category";

import type { User } from "@/entities/user";
import { ensureAdmin } from "@/entities/user";

import { DEFAULT_CATEGORIES } from "./data/categories.data";
import { CATEGORIES_API_MESSAGES } from "./categories.messages";

import { wait } from "@/shared/lib/time";

let categories: Category[] = [...DEFAULT_CATEGORIES];

export function __resetCategories(data?: Category[]) {
  categories = data ? [...data] : [];
}

export const categoriesApi = {
  async getCategories() {
    await wait();
    return categories.filter((c) => c.isActive).sort((a, b) => a.order - b.order);
  },

  async getAllCategories(admin: User) {
    await wait();
    ensureAdmin(admin);
    return [...categories].sort((a, b) => a.order - b.order);
  },

  async getCategoryById(id: string) {
    await wait();
    return categories.find((c) => c.id === id);
  },

  async createCategory(data: Omit<Category, "id" | "slug"> & { slug?: string }, admin: User) {
    await wait();
    ensureAdmin(admin);

    const id = `cat-${Date.now()}`;
    const slug = slugifyCategory(data.slug ?? data.name);

    ensureUniqueCategorySlug(slug, categories);

    const category: Category = {
      ...data,
      id,
      slug,
      parentId: data.parentId ?? null,
    };

    categories.push(category);
    return category;
  },

  async updateCategory(id: string, patch: Partial<Omit<Category, "id">>, admin: User) {
    await wait();
    ensureAdmin(admin);

    const category = categories.find((c) => c.id === id);
    if (!category) throw new Error(CATEGORIES_API_MESSAGES.CATEGORY_NOT_FOUND);

    if (patch.slug || patch.name) {
      const newSlug = slugifyCategory(patch.slug ?? patch.name!);
      if (newSlug !== category.slug) {
        ensureUniqueCategorySlug(newSlug, categories, id);
        patch.slug = newSlug;
      }
    }

    Object.assign(category, patch);
    return category;
  },

  async deleteCategory(id: string, admin: User) {
    await wait();
    ensureAdmin(admin);

    const category = categories.find((c) => c.id === id);
    if (!category) return false;

    category.isActive = false;
    return true;
  },
};
