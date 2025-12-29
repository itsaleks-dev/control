import styled, { keyframes } from "styled-components";

const easeOut = "cubic-bezier(0.16, 1, 0.3, 1)";

const lineGrow = keyframes`
  from { transform: scaleY(0); opacity: 0; }
  to   { transform: scaleY(1); opacity: 1; }
`;

const navIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
`;

export const Root = styled.div`
  background: #fff;
  color: #000;

  display: grid;
  grid-template-rows: 1fr auto 1fr;
  align-items: center;
  justify-items: center;

  position: relative;
  overflow: hidden;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: flex;
    flex-direction: column;
  }
`;

export const Nav = styled.div`
  position: relative;

  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 12px 0;

  opacity: 0;
  animation: ${navIn} 0.9s ${easeOut} both;
  animation-delay: 0.35s;

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    animation: none;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: row;
    padding: 18px;
  }
`;

export const NavButton = styled.button`
  background: none;
  border: none;

  color: rgba(0, 0, 0, 0.75);
  font-size: 11px;
  letter-spacing: 0.4em;
  cursor: pointer;
  padding: 6px 0;

  transition:
    color 0.25s ${easeOut},
    transform 0.25s ${easeOut};

  &[data-active="true"] {
    color: #000;
  }

  &:hover {
    color: #000;
    transform: translateX(1px);
  }
`;

export const Indicator = styled.div`
  position: absolute;
  left: -18px;
  top: 0;

  width: 2px;
  background: #fff;
  border-radius: 2px;

  transition:
    transform 0.6s ${easeOut},
    height 0.6s ${easeOut};
`;

export const Line = styled.div`
  width: 1px;
  height: 100%;
  background: rgba(0, 0, 0, 0.35);

  transform-origin: top;
  animation: ${lineGrow} 1.1s ${easeOut} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
