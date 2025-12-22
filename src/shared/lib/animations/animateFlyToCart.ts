export function animateFlyToCart(sourceImg: HTMLImageElement | null) {
  if (!sourceImg) return;

  const cartEl = document.querySelector("[data-cart-icon]") as HTMLElement | null;
  if (!cartEl) return;

  const imgRect = sourceImg.getBoundingClientRect();
  const cartRect = cartEl.getBoundingClientRect();

  const clone = sourceImg.cloneNode(true) as HTMLImageElement;

  clone.style.position = "fixed";
  clone.style.left = `${imgRect.left}px`;
  clone.style.top = `${imgRect.top}px`;
  clone.style.width = `${imgRect.width}px`;
  clone.style.height = `${imgRect.height}px`;
  clone.style.objectFit = "cover";
  clone.style.borderRadius = "16px";
  clone.style.zIndex = "3000";
  clone.style.pointerEvents = "none";
  clone.style.opacity = "1";
  clone.style.willChange = "transform, opacity";
  clone.style.transition = "transform 0.7s cubic-bezier(0.22, 0.61, 0.36, 1), opacity 0.7s ease";
  clone.style.transformOrigin = "center center";

  document.body.appendChild(clone);

  const translateX = cartRect.left + cartRect.width / 2 - (imgRect.left + imgRect.width / 2);

  const translateY = cartRect.top + cartRect.height / 2 - (imgRect.top + imgRect.height / 2);

  requestAnimationFrame(() => {
    clone.style.transform = `translate(${translateX}px, ${translateY}px) scale(0.2)`;
    clone.style.opacity = "0.1";
  });

  const handleEnd = () => {
    clone.remove();
  };

  clone.addEventListener("transitionend", handleEnd, { once: true });
}
