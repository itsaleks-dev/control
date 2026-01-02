import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import type { Product } from "@/entities/products";

import { productsApi } from "@/shared/fakeApi";
import { AppLoader } from "@/shared/ui/AppLoader";
import { ErrorState } from "@/shared/ui/ErrorState";
import { useBreadcrumbs } from "@/shared/lib/breadcrumbs/useBreadcrumbs";
import { JsonLd } from "@/shared/lib/seo/JsonLd";
import { analyticsApi } from "@/shared/lib/analytics/analytics.api";

import { Breadcrumbs } from "@/widgets/Breadcrumbs";

export function ProductPage() {
  const { slug } = useParams<{ slug: string }>();

  const [product, setProduct] = useState<Product | null>(null);
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;

    setStatus("loading");

    productsApi
      .getProductBySlug(slug)
      .then((res) => {
        if (!res) throw new Error("Товар не знайдено");
        setProduct(res);
        setStatus("success");
      })
      .catch((e: Error) => {
        setError(e.message);
        setStatus("error");
      });
  }, [slug]);

  useEffect(() => {
    if (product) analyticsApi.viewProduct(product);
  }, [product]);

  // ✅ ВАЖНО — вызываем ВСЕГДА
  const { breadcrumbs, schema } = useBreadcrumbs({
    product: product ?? undefined,
  });

  // ⬇️ А вот теперь можно return'ы
  if (status === "loading") return <AppLoader />;
  if (status === "error") return error ? <ErrorState description={error} /> : <ErrorState />;
  if (!product) return null;

  return (
    <>
      <JsonLd data={schema} />
      <Breadcrumbs breadcrumbs={breadcrumbs} />

      <h1>{product.name}</h1>
      <pre>{JSON.stringify(product, null, 2)}</pre>
    </>
  );
}
