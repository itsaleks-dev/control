import styled from "styled-components";

const ease = "cubic-bezier(0.16, 1, 0.3, 1)";

export const Nav = styled.nav`
  display: flex;
  gap: 42px;

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    display: none;
  }
`;

export const NavItem = styled.a`
  position: relative;
  background: none;
  border: none;

  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.42em;
  text-transform: uppercase;
  color: rgba(0, 0, 0, 0.65);

  padding: 8px 14px 8px 0;
  cursor: pointer;

  transition:
    color 0.25s ${ease},
    transform 0.25s ${ease};

  &::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: -6px;

    width: 100%;
    height: 1px;
    background: currentColor;

    opacity: 0;
    transform: scaleX(0);
    transform-origin: left;
    transition:
      transform 0.35s ${ease},
      opacity 0.25s ease;
  }

  &:hover {
    color: #000;
    transform: translateY(-1px);
  }

  &:hover::after {
    opacity: 1;
    transform: scaleX(1);
  }

  /* стрелка */
  &[data-has-arrow]::before {
    content: "⌄";
    position: absolute;
    right: 0;
    top: 9px;
    transform: translateY(-45%) scale(0.9);

    font-size: 16px;
    letter-spacing: 0;
    opacity: 0.45;

    transition:
      transform 0.35s ${ease},
      opacity 0.25s ease;
  }

  &[data-has-arrow]:hover::before {
    transform: translateY(-20%) rotate(180deg);
    opacity: 1;
  }
`;
