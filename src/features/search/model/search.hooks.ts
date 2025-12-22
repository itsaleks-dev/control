import { useCallback, useEffect, useState, type ChangeEvent } from "react";

import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { appServices } from "@/app/services/app.service";

import { SEARCH_LIMIT, SEARCH_TYPING_PLACEHOLDERS } from "@/features/search/config";
import { useTypingPlaceholder } from "@/features/search/ui/hooks/useTypingPlaceholder";

import type { SearchResult } from "@/features/search/domain";

import { fetchProducts } from "@/features/products/model/product.thunks";
import {
  closeSearch,
  setSearchQuery,
  selectIsSearchOpen,
  selectSearchQuery,
} from "@/features/search/model";

import {
  selectFullProducts,
  selectProductStatus,
} from "@/features/products/model/product.selectors";

const CLOSE_ANIMATION_DELAY = 260;

export function useSearchOverlay() {
  const dispatch = useAppDispatch();

  const isOpen = useAppSelector(selectIsSearchOpen);
  const query = useAppSelector(selectSearchQuery);
  const products = useAppSelector(selectFullProducts);
  const productStatus = useAppSelector(selectProductStatus);

  const [isClosing, setIsClosing] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);

  const typedPlaceholder = useTypingPlaceholder(
    SEARCH_TYPING_PLACEHOLDERS,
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

    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };

    document.addEventListener("keydown", onEsc);
    return () => document.removeEventListener("keydown", onEsc);
  }, [isOpen, handleClose]);

  useEffect(() => {
    if (isOpen && products.length === 0 && productStatus === "idle") {
      dispatch(fetchProducts(undefined));
    }
  }, [isOpen, products.length, productStatus, dispatch]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    let cancelled = false;

    appServices.search
      .searchProducts(products, { query, limit: SEARCH_LIMIT })
      .then((res: SearchResult[]) => {
        if (!cancelled) setResults(res);
      });

    return () => {
      cancelled = true;
    };
  }, [query, products]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchQuery(e.target.value));
  };

  return {
    isOpen,
    isClosing,
    query,
    status: productStatus,
    results,
    typedPlaceholder,
    handleChange,
    handleClose,
  };
}
