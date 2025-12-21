import { Outlet } from "react-router-dom";

import { Container } from "@/shared/layout/Container";

import { LayoutWrapper, Content } from "./AppLayout.styled";

export function AppLayout() {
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
