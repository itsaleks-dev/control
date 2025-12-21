import styled from "styled-components";

export const StyledButton = styled.button`
  padding: 12px 20px;
  border-radius: 8px;
  border: none;

  font-size: 14px;
  font-weight: 500;

  cursor: pointer;
  transition: opacity 0.2s ease;

  &[data-variant="primary"] {
    background: ${({ theme }) => theme.colors.text.primary};
    color: ${({ theme }) => theme.colors.text.inverse};
  }

  &[data-variant="secondary"] {
    background: ${({ theme }) => theme.background.bg.surface.hover};
    color: ${({ theme }) => theme.colors.text.primary};
  }

  &[data-variant="ghost"] {
    background: transparent;
    color: ${({ theme }) => theme.colors.text.primary};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;
