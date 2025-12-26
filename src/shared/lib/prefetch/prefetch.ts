const cache = new Map<string, Promise<any>>();

export function prefetch(key: string, loader: () => Promise<any>) {
  if (!cache.has(key)) {
    cache.set(key, loader());
  }
  return cache.get(key)!;
}
