import styled from "styled-components";

export const LayoutWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: ${({ theme }) => theme.background.bg.page};
  transition: background-color 0.35s ease;
`;

export const Content = styled.main`
  flex: 1;
  width: 100%;
`;
