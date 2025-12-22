import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { productsApi } from "@/shared/api/fakeApi";
import type { ProductPreview } from "@/entities/products";

import { AppLoader } from "@/shared/ui/AppLoader";
import { ErrorState } from "@/shared/ui/ErrorState";
import { EmptyState } from "@/shared/ui/EmptyState";

export function CatalogPage() {
  const [params] = useSearchParams();

  const page = Number(params.get("page") ?? 1);

  const [products, setProducts] = useState<ProductPreview[]>([]);
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setStatus("loading");

    productsApi
      .getProducts({ page, limit: 12 })
      .then((res) => {
        setProducts(res.data);
        setStatus("success");
      })
      .catch((e) => {
        setError(e.message);
        setStatus("error");
      });
  }, [page]);

  if (status === "loading") return <AppLoader />;
  if (status === "error") return <ErrorState description={error ?? undefined} />;
  if (!products.length) return <EmptyState />;

  return (
    <div>
      <h1>Catalog</h1>
      <pre>{JSON.stringify(products, null, 2)}</pre>
    </div>
  );
}
