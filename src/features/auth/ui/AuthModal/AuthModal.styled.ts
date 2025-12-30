import styled, { keyframes } from "styled-components";

import { mixins } from "@/shared/themes/variables/mixins";

const fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 10000;

  background: rgba(0, 0, 0, 0.45);
  ${mixins.flexCenter};

  animation: ${fadeIn} 0.22s ease-out forwards;
`;

export const ModalBox = styled.div`
  position: relative;
  width: calc(100vw - 24px);
  max-width: 420px;

  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 28px 24px;

  border-radius: 18px;
  background: ${({ theme }) => theme.colors.text.muted};
`;

export const Title = styled.h2`
  margin-bottom: 4px;
  font-size: 16px;
  font-weight: 500;
  line-height: 1;
  text-align: center;
  color: ${({ theme }) => theme.colors.text.primary};
`;

export const SwitchLink = styled.button`
  margin-top: 6px;
  width: 100%;
  border: none;
  background: none;
  font-size: 16px;
  line-height: 1;
  color: #fff;
  opacity: 0.75;
  cursor: pointer;
  transition: opacity 0.18s ease;

  &:hover {
    opacity: 1;
  }
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 10px;
  right: 12px;
  width: 28px;
  height: 28px;
  ${mixins.flexCenter};
  border-radius: 999px;
  border: none;
  font-size: 18px;
  line-height: 1;
  background: ${({ theme }) => theme.colors.text.inverse};
  color: ${({ theme }) => theme.colors.text.placeholder};

  cursor: pointer;
  transition:
    background 0.18s ease,
    transform 0.16s ease,
    box-shadow 0.18s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.text.error};
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
`;
