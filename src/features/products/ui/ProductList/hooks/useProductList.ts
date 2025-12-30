import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import { useAppSelector } from "@/app/store/hooks";
import { selectProductPreviews, selectProductStatus } from "@/features/products";

export function useProductList() {
  const products = useAppSelector(selectProductPreviews);
  const status = useAppSelector(selectProductStatus);
  const [searchParams] = useSearchParams();

  const category = searchParams.get("category");
  const needs = searchParams.get("needs");
  const condition = searchParams.get("condition");

  const filteredProducts = useMemo(() => {
    if (!products.length) return [];

    return products.filter((p) => {
      if (category && p.categoryId !== category) return false;
      if (needs && !p.needs?.includes(needs)) return false;
      if (condition && !p.condition?.includes(condition)) return false;
      return true;
    });
  }, [products, category, needs, condition]);

  const isEmpty = status === "succeeded" && filteredProducts.length === 0;

  return {
    products: filteredProducts,
    status,
    isEmpty,
  };
}
