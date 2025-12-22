// features/products/ui/ProductList/ProductList.tsx
import { useProductList } from "./hooks";
import { ProductCard } from "../ProductCard/ProductCard";

import { PRODUCT_LIST_TEXT } from "./ProductList.text";

import {
  SectionHeader,
  SectionTitle,
  PageSection,
  Inner,
  Grid,
  EmptyState,
} from "./ProductList.styled";

export function ProductList() {
  const { products, status, isEmpty } = useProductList();

  return (
    <PageSection>
      <Inner>
        <SectionHeader>
          <SectionTitle>{PRODUCT_LIST_TEXT.TITLE}</SectionTitle>
        </SectionHeader>

        {status === "loading" && <p>{PRODUCT_LIST_TEXT.LOADING}</p>}
        {status === "failed" && <p>{PRODUCT_LIST_TEXT.ERROR}</p>}

        {status === "succeeded" &&
          (isEmpty ? (
            <EmptyState>{PRODUCT_LIST_TEXT.EMPTY}</EmptyState>
          ) : (
            <Grid>
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </Grid>
          ))}
      </Inner>
    </PageSection>
  );
}
