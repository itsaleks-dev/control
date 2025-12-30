import { useEffect } from "react";
import { Outlet } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "@/app/store/hooks";

import { fetchCategories, selectCategoriesStatus } from "@/features/categories/model";
import { SearchOverlay } from "@/features/search/ui/SearchOverlay/SearchOverlay";
import { CartModal } from "@/features/cart/ui/CartModal/CartModal";
import { AuthModal } from "@/features/auth/ui/AuthModal/AuthModal";
import { BurgerMenu } from "@/features/burger/ui/BurgerMenu";

import { JsonLd } from "@/shared/lib/seo/JsonLd";
import { PageContainer } from "@/shared/layout";
import { useBreadcrumbs } from "@/shared/lib/breadcrumbs";

import { Header, Breadcrumbs, Footer } from "@/widgets";

import { LayoutWrapper, Content } from "./AppLayout.styled";

export function AppLayout() {
  const { breadcrumbs, schema } = useBreadcrumbs();
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectCategoriesStatus);

  useEffect(() => {
    if (status === "idle") dispatch(fetchCategories());
  }, [status, dispatch]);

  return (
    <LayoutWrapper>
      <Header />

      <Content>
        <PageContainer>
          <JsonLd data={schema} />
          <Breadcrumbs breadcrumbs={breadcrumbs} />
          <Outlet />
        </PageContainer>
      </Content>

      <Footer />

      <BurgerMenu />
      <SearchOverlay />
      <CartModal />
      <AuthModal />
    </LayoutWrapper>
  );
}
