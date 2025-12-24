import { useState, useRef, useLayoutEffect } from "react";
import { VERTICAL_NAV_ITEMS } from "./VerticalNavStrip.text";

export function useVerticalNavStrip() {
  const [active, setActive] = useState(VERTICAL_NAV_ITEMS[0].id);
  const buttonsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const indicatorRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const index = VERTICAL_NAV_ITEMS.findIndex((i) => i.id === active);
    const btn = buttonsRef.current[index];
    const indicator = indicatorRef.current;

    if (btn && indicator) {
      indicator.style.transform = `translateY(${btn.offsetTop}px)`;
      indicator.style.height = `${btn.offsetHeight}px`;
    }
  }, [active]);

  return {
    active,
    setActive,
    buttonsRef,
    indicatorRef,
  };
}
