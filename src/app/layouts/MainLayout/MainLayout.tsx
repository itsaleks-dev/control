import { Outlet } from "react-router-dom";

import { Container } from "@/shared/layout/Container";

import { LayoutWrapper, Content } from "./MainLayout.styled";

export function MainLayout() {
  return (
    <LayoutWrapper>
      <Content>
        <Container>
          <Outlet />
        </Container>
      </Content>
    </LayoutWrapper>
  );
}
