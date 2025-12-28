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
  font-size: 12px;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: #242424;
  cursor: pointer;

  &::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: -4px;

    width: 100%;
    height: 1px;
    background: rgba(0, 0, 0, 0.65);

    transform: scaleX(0);
    transform-origin: left;

    transition:
      transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
      opacity 0.2s ease;
    opacity: 0;
  }

  &:hover::after {
    transform: scaleX(1);
    opacity: 1;
  }
`;
