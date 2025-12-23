import { Outlet } from "react-router-dom";

import { PageContainer } from "@/shared/layout";
import { Header } from "@/widgets/Header/Header";
import { Breadcrumbs } from "@/widgets/Breadcrumbs";
import { JsonLd } from "@/shared/lib/seo/JsonLd";

import { useBreadcrumbs } from "@/shared/lib/breadcrumbs/useBreadcrumbs";
import { LayoutWrapper, Content } from "./AppLayout.styled";

export function AppLayout() {
  const { breadcrumbs, schema } = useBreadcrumbs();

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
    </LayoutWrapper>
  );
}
