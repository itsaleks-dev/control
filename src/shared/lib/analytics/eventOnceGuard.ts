const fired = new Set<string>();

export function fireOnceByKey(key: string, fire: () => void) {
  if (fired.has(key)) return;
  fired.add(key);
  fire();
}
