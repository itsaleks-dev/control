import styled from "styled-components";

export const Root = styled.div`
  ${({ theme }) => theme.mixins.flexCenter};
  justify-content: flex-end;
  gap: 16px;

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    [data-theme-toggle] {
      display: none;
    }
  }
`;
