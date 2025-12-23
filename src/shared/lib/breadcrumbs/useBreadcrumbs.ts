import { useLocation, useParams } from "react-router-dom";
import { useMemo } from "react";

import { buildBreadcrumbs } from "./buildBreadcrumbs";
import { buildBreadcrumbsSchema } from "./breadcrumbs.schema";
import type { Product, Category } from "@/entities";

type Params = {
  product?: Product;
  category?: Category;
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
