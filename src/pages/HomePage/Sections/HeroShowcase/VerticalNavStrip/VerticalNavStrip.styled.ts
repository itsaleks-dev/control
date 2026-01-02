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
  position: relative;
  display: grid;
  grid-template-rows: 1fr auto 1fr;
  align-items: center;
  justify-items: center;
  overflow: hidden;
  background: #fff;
  color: #242424;
`;

export const Nav = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 10px 0;
  gap: 12px;
  opacity: 0;
  animation: ${navIn} 0.9s ${easeOut} both;
  animation-delay: 0.35s;

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    animation: none;
  }
`;

export const NavButton = styled.button`
  background: none;
  border: none;
  padding: 5px 0;
  font-size: 12px;
  letter-spacing: 0.4em;
  color: rgba(0, 0, 0, 0.75);
  cursor: pointer;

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
