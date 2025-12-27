let lastPath: string | null = null;
let lastTime = 0;

export function firePageViewOnce(path: string, fire: () => void) {
  const now = Date.now();

  if (lastPath === path && now - lastTime < 800) return;

  lastPath = path;
  lastTime = now;
  fire();
}
