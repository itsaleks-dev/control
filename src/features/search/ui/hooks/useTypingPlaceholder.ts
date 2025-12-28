import { useEffect, useState } from "react";

export function useTypingPlaceholder(
  list: readonly string[],
  enabled: boolean,
  typingDelay = 60,
  pauseDelay = 1500,
) {
  const [index, setIndex] = useState(0);
  const [char, setChar] = useState(0);
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (!enabled || list.length === 0) {
      setTyped("");
      setChar(0);
      setIndex(0);
      return;
    }

    const text = list[index];

    if (char <= text.length) {
      const t = setTimeout(() => {
        setTyped(text.slice(0, char));
        setChar((c) => c + 1);
      }, typingDelay);

      return () => clearTimeout(t);
    }

    const pause = setTimeout(() => {
      setIndex((i) => (i + 1) % list.length);
      setChar(0);
      setTyped("");
    }, pauseDelay);

    return () => clearTimeout(pause);
  }, [list, enabled, index, char, typingDelay, pauseDelay]);

  return typed;
}
