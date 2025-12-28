import { useEffect, useState, type ChangeEvent } from "react";
import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { appServices } from "@/app/services/app.service";
import { SEARCH_LIMIT, SEARCH_TYPING_PLACEHOLDERS } from "@/features/search";
import { useTypingPlaceholder } from "./useTypingPlaceholder";
import { setSearchQuery, selectSearchQuery } from "@/features/search/model";
import {
  selectFullProducts,
  selectProductStatus,
} from "@/features/products/model/product.selectors";
import { fetchProducts } from "@/features/products/model/product.thunks";
import type { SearchResult } from "@/features/search";

export function useSearchEngine() {
  const dispatch = useAppDispatch();
  const query = useAppSelector(selectSearchQuery);
  const products = useAppSelector(selectFullProducts);
  const productStatus = useAppSelector(selectProductStatus);

  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  const typedPlaceholder = useTypingPlaceholder(SEARCH_TYPING_PLACEHOLDERS, query.length === 0);

  useEffect(() => {
    if (products.length === 0 && productStatus === "idle") {
      dispatch(fetchProducts(undefined));
    }
  }, [products.length, productStatus, dispatch]);

  useEffect(() => {
    if (query.trim().length < 1) {
      setResults([]);
      setLoading(false);
      return;
    }

    const t = setTimeout(() => {
      setLoading(true);
      appServices.search
        .searchProducts(products, { query, limit: SEARCH_LIMIT })
        .then(setResults)
        .finally(() => setLoading(false));
    }, 260);

    return () => clearTimeout(t);
  }, [query, products]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchQuery(e.target.value));
  };

  const isEmpty = query.trim().length >= 2 && !loading && results.length === 0;

  return { query, results, isEmpty, typedPlaceholder, handleChange };
}
