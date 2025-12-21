import { Outlet } from "react-router-dom";

import { PageContainer } from "@/shared/layout";
import { Header } from "@/widgets/Header/Header";

import { LayoutWrapper, Content } from "./AppLayout.styled";

export function AppLayout() {
  return (
    <LayoutWrapper>
      <Header />
      <Content>
        <PageContainer>
          <Outlet />
        </PageContainer>
      </Content>
    </LayoutWrapper>
  );
}
