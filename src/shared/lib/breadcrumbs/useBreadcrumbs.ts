import { useMemo } from "react";
import { useLocation, useParams } from "react-router-dom";

import { buildBreadcrumbs } from "./buildBreadcrumbs";
import { buildBreadcrumbsSchema } from "./breadcrumbs.schema";

import type { Category } from "@/entities/category";
import type { Product } from "@/entities/products";

type Params = {
  product?: Product | undefined;
  category?: Category | undefined;
};

export function useBreadcrumbs({ product, category }: Params = {}) {
  const location = useLocation();
  const params = useParams();

  const breadcrumbs = useMemo(
    () =>
      buildBreadcrumbs({
        pathname: location.pathname,
        params,
        product,
        category,
      }),
    [location.pathname, params, product, category],
  );

  const schema = useMemo(
    () => buildBreadcrumbsSchema(breadcrumbs, window.location.origin),
    [breadcrumbs],
  );

  return {
    breadcrumbs,
    schema,
  };
}
