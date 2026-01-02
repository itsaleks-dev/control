import styled from "styled-components";

export const Root = styled.div`
  ${({ theme }) => theme.mixins.flexCenter};
  justify-content: flex-end;
  gap: 10px;

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    gap: 6px;
  }
`;
