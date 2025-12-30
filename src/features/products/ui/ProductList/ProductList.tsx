import { ProductCard } from "@/features/products/ui/ProductCard";

import { useProductList } from "./hooks";

import { PRODUCT_LIST_TEXT } from "./ProductList.text";

import {
  PageSection,
  Inner,
  SectionHeader,
  SectionTitle,
  Grid,
  EmptyState,
} from "./ProductList.styled";

export function ProductList() {
  const { products, status, isEmpty } = useProductList();

  if (status === "loading") {
    return (
      <PageSection>
        <Inner>
          <SectionHeader>
            <SectionTitle>{PRODUCT_LIST_TEXT.TITLE}</SectionTitle>
          </SectionHeader>

          <p>{PRODUCT_LIST_TEXT.LOADING}</p>
        </Inner>
      </PageSection>
    );
  }

  if (status === "failed") {
    return (
      <PageSection>
        <Inner>
          <SectionHeader>
            <SectionTitle>{PRODUCT_LIST_TEXT.TITLE}</SectionTitle>
          </SectionHeader>

          <p>{PRODUCT_LIST_TEXT.ERROR}</p>
        </Inner>
      </PageSection>
    );
  }

  return (
    <PageSection>
      <Inner>
        <SectionHeader>
          <SectionTitle>{PRODUCT_LIST_TEXT.TITLE}</SectionTitle>
        </SectionHeader>

        {isEmpty ? (
          <EmptyState>{PRODUCT_LIST_TEXT.EMPTY}</EmptyState>
        ) : (
          <Grid>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </Grid>
        )}
      </Inner>
    </PageSection>
  );
}
