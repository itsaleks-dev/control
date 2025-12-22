import { useEffect, useState } from "react";

import { productsApi } from "@/shared/api/fakeApi";
import type { ProductPreview } from "@/entities/products";

import { AppLoader } from "@/shared/ui/AppLoader";
import { ErrorState } from "@/shared/ui/ErrorState";
import { EmptyState } from "@/shared/ui/EmptyState";

export function HomePage() {
  const [products, setProducts] = useState<ProductPreview[]>([]);
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setStatus("loading");

    productsApi
      .getProducts({ page: 1, limit: 8 })
      .then((res) => {
        setProducts(res.data);
        setStatus("success");
      })
      .catch((e) => {
        setError(e.message);
        setStatus("error");
      });
  }, []);

  if (status === "loading") return <AppLoader />;

  if (status === "error") {
    return <ErrorState description={error ?? undefined} />;
  }

  if (!products.length) {
    return <EmptyState title="Немає товарів" description="Спробуйте зайти пізніше" />;
  }

  return (
    <div>
      <h1>Home</h1>
      <pre>{JSON.stringify(products, null, 2)}</pre>
    </div>
  );
}
