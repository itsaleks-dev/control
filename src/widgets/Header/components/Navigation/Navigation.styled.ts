import styled from "styled-components";

export const Nav = styled.nav`
  display: flex;
  gap: 40px;

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    display: none;
  }
`;

export const NavItem = styled.a`
  position: relative;
  font-size: 14px;
  letter-spacing: 0.2em;
  color: #242424;
  cursor: pointer;
`;
