import type { ProductPreview } from "@/entities/products";

import { ProductCard } from "@/features/products/ui/ProductCard";

import { SEARCH_RESULTS_LIST_TEXT } from "./SearchResultsList.text";

import { Grid, EmptyState } from "./SearchResultsList.styled";

type Props = {
  products: ProductPreview[];
};

export function SearchResultsList({ products }: Props) {
  if (!products.length) {
    return <EmptyState>{SEARCH_RESULTS_LIST_TEXT.EMPTY}</EmptyState>;
  }

  return (
    <Grid>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </Grid>
  );
}
