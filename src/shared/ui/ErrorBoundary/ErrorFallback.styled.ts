import styled from 'styled-components';

export const Wrapper = styled.div`
  min-height: 60vh;
  padding: 40px 20px;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  text-align: center;

  background: ${({ theme }) => theme.background.bg.page};
  color: ${({ theme }) => theme.colors.text.primary};
`;

export const Title = styled.h2`
  margin: 0 0 12px;
  font-size: 24px;
  font-weight: 600;
`;

export const Text = styled.p`
  margin: 0 0 24px;
  font-size: 16px;
  color: ${({ theme }) => theme.colors.text.muted};
`;

export const ReloadButton = styled.button`
  padding: 10px 18px;

  font-size: 14px;
  font-weight: 600;

  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.background.bg.nav};
  background: ${({ theme }) => theme.background.bg.nav};
  color: ${({ theme }) => theme.colors.text.inverse};

  cursor: pointer;

  transition:
    transform 0.12s ease,
    opacity 0.12s ease;

  &:hover {
    opacity: 0.92;
  }

  &:active {
    transform: translateY(1px);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.text.primary};
    outline-offset: 3px;
  }
`;
