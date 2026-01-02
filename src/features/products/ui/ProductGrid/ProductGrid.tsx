import type { ProductPreview } from "@/entities/products";

import { ProductCard } from "@/features/products/ui/ProductCard";

import { Grid, EmptyState } from "./ProductGrid.styled";

type Props = {
  products: ProductPreview[];
};

export function ProductGrid({ products }: Props) {
  if (!products.length) return <EmptyState>Нічого не знайдено</EmptyState>;

  return (
    <Grid>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </Grid>
  );
}
