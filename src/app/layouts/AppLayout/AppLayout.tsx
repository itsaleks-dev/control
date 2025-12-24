import { Outlet } from "react-router-dom";

import { JsonLd } from "@/shared/lib/seo/JsonLd";
import { PageContainer } from "@/shared";
import { useBreadcrumbs } from "@/shared/lib";

import { Header } from "@/widgets";
import { Breadcrumbs } from "@/widgets";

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
