import styled, { keyframes } from "styled-components";

const slideIn = keyframes`
  from {
    opacity: 0;
    transform: translate(-50%, 18px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0) scale(1);
  }
`;

const slideOut = keyframes`
  from {
    opacity: 1;
    transform: translate(-50%, 0) scale(1);
  }
  to {
    opacity: 0;
    transform: translate(-50%, 18px) scale(0.96);
  }
`;

export const CartOverlay = styled.div``;

export const CartPanel = styled.div<{ $closing?: boolean }>`
  position: fixed;
  top: 120px;
  left: 50%;
  transform: translateX(-50%);
  width: min(960px, calc(100vw - 40px));
  max-height: calc(100dvh - 160px);
  z-index: 1900;

  display: flex;
  flex-direction: column;
  padding: 30px 20px 16px;
  border-radius: 16px;

  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(6px);
  box-shadow: 0 30px 120px rgba(0, 0, 0, 0.35);

  animation: ${({ $closing }) => ($closing ? slideOut : slideIn)} 0.28s
    cubic-bezier(0.16, 1, 0.3, 1);

  @media (max-width: 720px) {
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: calc(100vw - 24px);
    max-height: calc(100dvh - 160px);
  }
`;

export const CartHeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 20px;
`;

export const CartTitle = styled.h2`
  font-weight: 700;
  letter-spacing: 0.3px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.text.primary};
`;

export const CartSubtitle = styled.div`
  margin-top: 4px;

  color: ${({ theme }) => theme.colors.text.soft};
`;

export const CloseButton = styled.button`
  width: 26px;
  height: 26px;
  border-radius: 999px;
  border: none;
  font-size: 16px;

  cursor: pointer;

  transition:
    background 0.18s ease,
    transform 0.16s ease,
    box-shadow 0.18s ease;

  &:hover {
    transform: translateY(-1px);
  }
`;

export const CartBody = styled.div`
  flex: 1;
  min-height: 80px;
  max-height: 420px;
`;

export const CartEmptyState = styled.div`
  padding: 10px 2px 14px;

  color: ${({ theme }) => theme.colors.text.soft};
`;

export const CartList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const CartRow = styled.div`
  display: grid;
  grid-template-columns: auto minmax(0, 2fr) auto auto auto;
  align-items: center;
  column-gap: 15px;
  padding: 12px 14px;
  border-radius: 16px;

  @media (max-width: 720px) {
    grid-template-columns: auto minmax(0, 1.5fr) auto;
    grid-template-rows: auto auto;
    row-gap: 6px;

    & > :nth-child(4),
    & > :nth-child(5) {
      justify-self: flex-end;
    }
  }

  @media (max-width: 520px) {
    grid-template-columns: auto minmax(0, 1fr);
    grid-template-rows: auto auto auto;
  }
`;

export const CartRowImage = styled.div`
  overflow: hidden;
  width: 70px;
  height: 70px;
  border-radius: 10px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: 520px) {
    width: 76px;
    height: 76px;
  }
`;

export const CartRowInfo = styled.div`
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
`;

export const CartRowTitle = styled.div`
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;

  font-weight: 600;
  text-overflow: ellipsis;
`;

export const CartRowMeta = styled.div`
  color: ${({ theme }) => theme.colors.text.soft};
`;

export const CartRowQty = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

  span {
    min-width: 22px;

    font-weight: 500;
    text-align: center;
  }
`;

export const QtyButton = styled.button`
  width: 24px;
  height: 24px;
  border-radius: 999px;
  border: none;
  font-size: 16px;
  transition:
    background 0.16s ease,
    transform 0.16s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-1px);
  }
`;

export const CartRowPrice = styled.div`
  min-width: 80px;

  font-weight: 700;
  text-align: right;
  color: ${({ theme }) => theme.colors.text.primary};

  @media (max-width: 520px) {
    margin-top: 5px;
  }
`;

export const RemoveButton = styled.button`
  margin-left: 4px;
  border: none;
  background: transparent;

  cursor: pointer;

  &:hover {
  }
`;

export const CartFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding-top: 12px;
  margin-top: 20px;
  gap: 24px;

  @media (max-width: 720px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const FooterLeft = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
`;

export const FooterRight = styled.div`
  min-width: 260px;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const ClearCartButton = styled.button`
  border: none;
  background: transparent;

  cursor: pointer;

  &:hover {
  }
`;

export const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
`;

export const SummaryLabel = styled.div`
  color: ${({ theme }) => theme.colors.text.soft};
`;

export const SummaryValue = styled.div`
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text.primary};
`;

export const CheckoutButton = styled.button`
  margin-top: 8px;
`;
