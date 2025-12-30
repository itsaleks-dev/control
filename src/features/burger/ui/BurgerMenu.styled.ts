import styled from "styled-components";

export const BurgerOverlay = styled.div<{ $open: boolean }>`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.25);
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  pointer-events: ${({ $open }) => ($open ? "auto" : "none")};
  transition: opacity 0.25s ease;
  z-index: 998;
`;

export const BurgerPanel = styled.div<{ $open: boolean }>`
  position: fixed;
  left: 0;
  top: 0;
  width: 300px;
  height: 100vh;
  padding: 24px 20px;

  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(12px);
  transform: translateX(${({ $open }) => ($open ? "0" : "-100%")});
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);

  display: flex;
  flex-direction: column;
  gap: 6px;

  z-index: 999;
`;

export const CloseBtn = styled.button`
  align-self: flex-end;
  border: none;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  font-size: 22px;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.7);

  &:hover {
    background: rgba(255, 255, 255, 1);
  }
`;

export const Item = styled.div`
  padding: 10px 0;

  a {
    font-size: 15px;
    color: #111;
    text-decoration: none;

    &:hover {
      opacity: 0.6;
    }
  }
`;

export const CategoryGroup = styled.div`
  margin-bottom: 8px;
`;

export const CategoryParent = styled.div<{ $expanded: boolean }>`
  font-size: 16px;
  font-weight: 600;
  padding: 10px 0;
  cursor: pointer;

  color: ${({ $expanded }) => ($expanded ? "#000" : "#222")};

  display: flex;
  justify-content: space-between;
  align-items: center;

  &::after {
    content: "${({ $expanded }) => ($expanded ? "−" : "+")}";
    font-size: 20px;
    opacity: 0.6;
  }
`;

export const CategoryChildren = styled.div<{ $visible: boolean }>`
  max-height: ${({ $visible }) => ($visible ? "600px" : "0")};
  overflow: hidden;
  transition: max-height 0.35s ease;
  padding-left: ${({ $visible }) => ($visible ? "12px" : "12px")};

  a {
    display: block;
    padding: 6px 0;
  }
`;
