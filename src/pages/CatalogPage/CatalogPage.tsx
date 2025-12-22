import { useEffect } from "react";

import { useAppDispatch } from "@/app/store/hooks";
import { fetchProducts } from "@/features/products/model/product.thunks";
import { ProductList } from "@/features/products/ui";

import { PageWrapper, PageTitle } from "./CatalogPage.styled";
import { CATALOG_PAGE_TEXT } from "./CatalogPage.text";

export function CatalogPage() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <PageWrapper>
      <PageTitle>{CATALOG_PAGE_TEXT.TITLE}</PageTitle>
      <ProductList />
    </PageWrapper>
  );
}
