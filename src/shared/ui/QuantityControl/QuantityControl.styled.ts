import styled from "styled-components";

export const QuantityWrapper = styled.div`
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 8px;
  border-radius: 10px;
  background: rgba(0, 0, 0, 0.05);
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    gap: 6px;
  }
`;

export const QtyControlButton = styled.button`
  width: 22px;
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 999px;
  background: ${({ theme }) => theme.background.bg.page};
  cursor: pointer;
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    width: 30px;
    height: 30px;
  }

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  }

  &:disabled {
    opacity: 0.4;
  }
`;

export const QtyValue = styled.span`
  min-width: 18px;
  font-size: 13px;
  font-weight: 500;
  text-align: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: 16px;
  }

  transition: transform 0.2s ease;

  &.bump {
    transform: scale(1.25);
  }
`;
