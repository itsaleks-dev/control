import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import { useAppSelector } from "@/app/store/hooks";
import {
  selectProductPreviews,
  selectProductStatus,
} from "@/features/products/model/product.selectors";

export function useProductList() {
  const products = useAppSelector(selectProductPreviews);
  const status = useAppSelector(selectProductStatus);

  const [searchParams] = useSearchParams();

  const category = searchParams.get("category");
  const needs = searchParams.get("needs");
  const condition = searchParams.get("condition");

  const filteredProducts = useMemo(() => {
    let result = products;

    if (category) {
      result = result.filter((p) => p.categoryId === category);
    }

    if (needs) {
      result = result.filter((p) => p.needs?.includes(needs));
    }

    if (condition) {
      result = result.filter((p) => p.condition?.includes(condition));
    }

    return result;
  }, [products, category, needs, condition]);

  const isEmpty = useMemo(
    () => status === "succeeded" && filteredProducts.length === 0,
    [status, filteredProducts.length],
  );

  return {
    products: filteredProducts,
    status,
    isEmpty,
  };
}
