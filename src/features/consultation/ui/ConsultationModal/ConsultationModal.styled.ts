import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const scaleUp = keyframes`
  from {
    opacity: 0;
    transform: scale(0.96);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`;

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1800;
  background: rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;

  animation: ${fadeIn} 0.2s ease-out;
  z-index: 1200;
`;

export const ModalBox = styled.div`
  position: relative;
  width: 100%;
  max-width: 420px;
  padding: 28px 24px 24px;

  border-radius: 20px;
  background: #ffffff;

  box-shadow:
    0 24px 60px rgba(0, 0, 0, 0.15),
    0 0 0 1px rgba(0, 0, 0, 0.05) inset;

  animation: ${scaleUp} 0.22s cubic-bezier(0.16, 1, 0.3, 1);
`;

export const Title = styled.h2`
  margin-bottom: 18px;
  text-align: center;

  font-size: 20px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text.primary};
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 12px;
  right: 12px;

  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 50%;
  border: none;
  background: #f3f3f3;
  color: #242424;

  cursor: pointer;
  transition:
    background 0.15s ease,
    transform 0.15s ease;

  &:hover {
    background: #e9e9e9;
    transform: scale(1.05);
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const Label = styled.label`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text.muted};
`;

const baseInput = `
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid ${({ theme }: any) => theme.colors.border.subtle};
  font-size: 14px;
  background: ${({ theme }: any) => theme.colors.bg.surface};
  color: ${({ theme }: any) => theme.colors.text.primary};

  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &:focus {
    outline: none;
    border-color: ${({ theme }: any) => theme.colors.border.input};
    box-shadow: 0 0 0 3px rgba(0,0,0,0.05);
  }
`;

export const Input = styled.input`
  ${baseInput}
`;

export const Textarea = styled.textarea`
  ${baseInput}
  min-height: 96px;
  resize: none;
`;

export const Submit = styled.button`
  margin-top: 6px;
  padding: 14px;

  border-radius: 999px;
  border: none;

  background: ${({ theme }) => theme.colors.text.primary};
  color: ${({ theme }) => theme.colors.text.inverse};

  font-size: 14px;
  font-weight: 600;

  cursor: pointer;
  transition:
    transform 0.15s ease,
    opacity 0.15s ease;

  &:hover {
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.6;
    cursor: default;
    transform: none;
  }
`;

export const Error = styled.span`
  font-size: 12px;
  color: #d64545;
`;
