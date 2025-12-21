import styled from "styled-components";

export const Wrapper = styled.div`
  min-height: 100vh;

  display: grid;
  place-items: center;

  background: ${({ theme }) => theme.background.bg.page};
`;

export const Text = styled.div`
  font-size: 16px;
  font-weight: 500;
  letter-spacing: 0.08em;

  color: ${({ theme }) => theme.colors.text.muted};
`;
