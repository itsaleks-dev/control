import { useEffect } from "react";

import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { fetchProducts } from "@/features/products/model/product.thunks";
import { selectIsProductsLoaded } from "@/features/products/model/product.selectors";
import { ProductList } from "@/features/products/ui";

import { PageWrapper, PageTitle } from "./CatalogPage.styled";
import { CATALOG_PAGE_TEXT } from "./CatalogPage.text";

export function CatalogPage() {
  const dispatch = useAppDispatch();
  const isLoaded = useAppSelector(selectIsProductsLoaded);

  useEffect(() => {
    if (!isLoaded) {
      dispatch(fetchProducts());
    }
  }, [dispatch, isLoaded]);

  return (
    <PageWrapper>
      <PageTitle>{CATALOG_PAGE_TEXT.TITLE}</PageTitle>
      <ProductList />
    </PageWrapper>
  );
}
