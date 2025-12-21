import styled from "styled-components";

export const PageContainer = styled.div`
  width: 100%;
  max-width: ${({ theme }) => theme.containers.desktopXL};
  margin: 0 auto;
  padding: 0 10px;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktopXL}) {
    max-width: ${({ theme }) => theme.containers.desktop};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    max-width: ${({ theme }) => theme.containers.laptopXL};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.laptopXL}) {
    max-width: ${({ theme }) => theme.containers.laptop};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    max-width: ${({ theme }) => theme.containers.tablet};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    max-width: ${({ theme }) => theme.containers.mobile};
  }
`;
