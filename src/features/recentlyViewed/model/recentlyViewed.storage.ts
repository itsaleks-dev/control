import { getFromStorage, saveToStorage, removeFromStorage } from "@/shared/lib/storage";

import type { RecentlyViewedItem } from "@/features/recentlyViewed/domain";

const STORAGE_KEY = "recentlyViewed";
const MAX_ITEMS = 10;

export function addRecentlyViewed(slug: string): void {
  if (!slug) return;

  const saved = getFromStorage<RecentlyViewedItem[]>(STORAGE_KEY, []);
  const now = new Date().toISOString();

  const updated: RecentlyViewedItem[] = [
    { slug, viewedAt: now },
    ...saved.filter((item) => item.slug !== slug),
  ].slice(0, MAX_ITEMS);

  saveToStorage(STORAGE_KEY, updated);
}

export function getRecentlyViewed(): RecentlyViewedItem[] {
  return getFromStorage<RecentlyViewedItem[]>(STORAGE_KEY, []);
}

export function getRecentlyViewedSlugs(): string[] {
  return getRecentlyViewed().map((i) => i.slug);
}

export function clearRecentlyViewed(): void {
  removeFromStorage(STORAGE_KEY);
}
