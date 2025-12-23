import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { productsApi } from "@/shared/api/fakeApi";
import type { Product } from "@/entities/products";

import { AppLoader } from "@/shared/ui/AppLoader";
import { ErrorState } from "@/shared/ui/ErrorState";
import { Breadcrumbs } from "@/widgets/Breadcrumbs";
import { useBreadcrumbs } from "@/shared/lib/breadcrumbs/useBreadcrumbs";
import { JsonLd } from "@/shared/lib/seo/JsonLd";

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
      .catch((e) => {
        setError(e.message);
        setStatus("error");
      });
  }, [slug]);

  if (status === "loading") return <AppLoader />;
  if (status === "error") return <ErrorState description={error ?? undefined} />;
  if (!product) return null;

  const { breadcrumbs, schema } = useBreadcrumbs({ product });

  return (
    <>
      <JsonLd data={schema} />
      <Breadcrumbs breadcrumbs={breadcrumbs} />

      <h1>{product.name}</h1>
      <pre>{JSON.stringify(product, null, 2)}</pre>
    </>
  );
}
