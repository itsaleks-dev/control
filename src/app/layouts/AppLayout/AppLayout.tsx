import { Outlet } from 'react-router-dom';

import { Container } from '@/shared/layout/Container';
import { Header } from '@/widgets/Header/Header';

import { LayoutWrapper, Content } from './AppLayout.styled';

export function AppLayout() {
  return (
    <LayoutWrapper>
      <Header />
      <Content>
        <Container>
          <Outlet />
        </Container>
      </Content>
    </LayoutWrapper>
  );
}
