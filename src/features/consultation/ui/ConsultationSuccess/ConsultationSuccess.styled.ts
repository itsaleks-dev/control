import styled from "styled-components";

export const Wrapper = styled.div`
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  max-width: 420px;

  padding: 36px 28px;
  border-radius: 20px;

  text-align: center;
  background: #ffffff;

  box-shadow:
    0 24px 60px rgba(0, 0, 0, 0.15),
    0 0 0 1px rgba(0, 0, 0, 0.06) inset;
`;

export const Title = styled.h2`
  margin-bottom: 12px;

  font-size: 20px;
  font-weight: 600;
  line-height: 28px;

  color: ${({ theme }) => theme.colors.text.primary};
`;

export const Text = styled.p`
  margin-bottom: 22px;

  font-size: 16px;
  line-height: 26px;

  color: #242424;
`;

export const Button = styled.button`
  padding: 12px 24px;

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
    opacity: 0.9;
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.15);
  }
`;
