import styled from "styled-components";

export const MegaMenuWrapper = styled.div<{ $isOpen: boolean }>`
  position: absolute;
  top: calc(100% + 12px);
  left: 50%;
  transform: translateX(-50%) translateY(${({ $isOpen }) => ($isOpen ? "0" : "8px")});

  opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
  pointer-events: ${({ $isOpen }) => ($isOpen ? "auto" : "none")};

  width: min(980px, calc(100vw - 40px));
  padding: 18px;

  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 18px;
  box-shadow: 0 18px 60px rgba(0, 0, 0, 0.18);
  backdrop-filter: blur(14px);

  transition:
    opacity 0.18s ease,
    transform 0.18s ease;

  z-index: 9999;

  &::before {
    content: "";
    position: absolute;
    top: -14px;
    left: 0;
    width: 100%;
    height: 14px;
  }
`;

export const MegaMenuGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px 18px;
`;

export const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
`;

export const SectionLabel = styled.div`
  padding-left: 10px;
  font-size: 11px;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  opacity: 0.7;
`;

export const Item = styled.div`
  a {
    display: flex;
    align-items: center;
    height: 40px;
    padding: 0 10px;

    font-size: 13px;
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;

    color: #111;
    border-radius: 999px;
    transition: background 0.18s ease;
  }

  &:hover a {
    background: rgba(0, 0, 0, 0.05);
  }
`;
