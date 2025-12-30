import { useCallback, useEffect, useMemo, useState, type ChangeEvent } from "react";

import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { appServices } from "@/app/services";

import { useTypingPlaceholder } from "@/features/search/ui/hooks";
import type { SearchResult } from "@/features/search/domain";
import { buildSmartPlaceholders } from "@/features/search/lib";
import { fetchProducts } from "@/features/products";
import {
  closeSearch,
  setSearchQuery,
  selectIsSearchOpen,
  selectSearchQuery,
} from "@/features/search/model";
import { selectFullProducts, selectProductStatus } from "@/features/products";

const CLOSE_ANIMATION_DELAY = 260;
const SEARCH_LIMIT = 10;

export function useSearchOverlay() {
  const dispatch = useAppDispatch();

  const isOpen = useAppSelector(selectIsSearchOpen);
  const query = useAppSelector(selectSearchQuery);
  const products = useAppSelector(selectFullProducts);
  const productStatus = useAppSelector(selectProductStatus);

  const [isClosing, setIsClosing] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  const smartPlaceholders = useMemo(() => buildSmartPlaceholders(products), [products]);

  const typedPlaceholder = useTypingPlaceholder(
    smartPlaceholders,
    isOpen && !isClosing && query.length === 0,
  );

  const handleClose = useCallback(() => {
    setIsClosing(true);
    setTimeout(() => {
      dispatch(closeSearch());
      setIsClosing(false);
    }, CLOSE_ANIMATION_DELAY);
  }, [dispatch]);

  useEffect(() => {
    if (!isOpen) return;
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && handleClose();
    document.addEventListener("keydown", onEsc);
    return () => document.removeEventListener("keydown", onEsc);
  }, [isOpen, handleClose]);

  useEffect(() => {
    if (isOpen && products.length === 0 && productStatus === "idle") {
      dispatch(fetchProducts());
    }
  }, [isOpen, products.length, productStatus, dispatch]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    const t = setTimeout(() => {
      appServices.search
        .searchProducts(products, { query, limit: SEARCH_LIMIT })
        .then((res) => !cancelled && setResults(res))
        .finally(() => !cancelled && setLoading(false));
    }, 260);

    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [query, products]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchQuery(e.target.value));
  };

  return {
    isOpen,
    isClosing,
    query,
    status: loading ? "loading" : productStatus,
    results,
    typedPlaceholder,
    handleChange,
    handleClose,
  };
}
