import { useEffect, useState } from "react";
import type { ProductPreview } from "@/entities";

import { AppLoader, ErrorState } from "@/shared";
import { productsApi } from "@/shared/fakeApi";

import { HomePageView } from "./HomePage.view";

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
  if (status === "error") return <ErrorState description={error ?? undefined} />;

  return <HomePageView products={products} />;
}
