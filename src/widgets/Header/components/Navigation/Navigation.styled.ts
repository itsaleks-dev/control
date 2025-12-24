import styled from "styled-components";

export const Nav = styled.nav`
  display: flex;
  gap: 32px;

  a {
    position: relative;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0.5px;
    color: ${({ theme }) => theme.colors.text.primary};

    &::after {
      content: "";
      position: absolute;
      left: 0;
      bottom: -6px;
      width: 0;
      height: 1px;
      background: currentColor;
      transition: width 0.25s ease;
    }

    &:hover::after {
      width: 100%;
    }
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    display: none;
  }
`;
