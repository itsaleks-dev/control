import { useEffect, useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { closeSearch, setSearchQuery, selectSearchQuery } from "@/features/search/model";

export function useSearchOverlay() {
  const dispatch = useAppDispatch();
  const query = useAppSelector(selectSearchQuery);

  const isActive = query.trim().length > 0;

  const close = useCallback(() => {
    dispatch(setSearchQuery(""));
    dispatch(closeSearch());
  }, [dispatch]);

  useEffect(() => {
    if (!isActive) return;

    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };

    document.addEventListener("keydown", onEsc);
    return () => document.removeEventListener("keydown", onEsc);
  }, [isActive, close]);

  useEffect(() => {
    if (!isActive) return;

    const onClick = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      if (!el.closest("[data-search-root]")) close();
    };

    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [isActive, close]);
}
