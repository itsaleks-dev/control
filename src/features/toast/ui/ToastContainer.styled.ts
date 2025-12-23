import styled, { keyframes } from "styled-components";
import { TOAST_BG, TOAST_DOT } from "./toastStyles";

const toastIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

export const Stack = styled.div`
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 2500;

  display: flex;
  flex-direction: column;
  gap: 10px;

  pointer-events: none;

  @media (max-width: 600px) {
    left: 50%;
    right: auto;
    transform: translateX(-50%);
  }
`;

export const ToastItem = styled.div<{ $type: keyof typeof TOAST_BG }>`
  min-width: 220px;
  max-width: 320px;

  padding: 10px 14px;
  border-radius: 999px;

  display: flex;
  align-items: center;
  gap: 8px;

  font-size: 13px;
  font-weight: 500;

  background: ${({ $type }) => TOAST_BG[$type]};
  color: #111;

  backdrop-filter: blur(16px) saturate(160%);
  -webkit-backdrop-filter: blur(16px) saturate(160%);

  box-shadow:
    0 14px 30px rgba(0, 0, 0, 0.18),
    0 0 0 1px rgba(255, 255, 255, 0.9) inset;

  pointer-events: auto;
  animation: ${toastIn} 0.32s ease-out;
`;

export const ToastDot = styled.span<{ $type: keyof typeof TOAST_DOT }>`
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: ${({ $type }) => TOAST_DOT[$type]};
`;
