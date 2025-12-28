import { Outlet } from "react-router-dom";

import { JsonLd } from "@/shared/lib/seo/JsonLd";
import { PageContainer } from "@/shared";
import { useBreadcrumbs } from "@/shared/lib";

import { Header, Breadcrumbs, Footer } from "@/widgets";
import { MobileSearch } from "@/features/search/ui/MobileSearch/MobileSearch";

import { LayoutWrapper, Content } from "./AppLayout.styled";

export function AppLayout() {
  const { breadcrumbs, schema } = useBreadcrumbs();

  return (
    <LayoutWrapper>
      <Header />
      <MobileSearch />

      <Content>
        <PageContainer>
          <JsonLd data={schema} />
          <Breadcrumbs breadcrumbs={breadcrumbs} />
          <Outlet />
        </PageContainer>
      </Content>
      <Footer />
    </LayoutWrapper>
  );
}
