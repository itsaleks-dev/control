import styled from "styled-components";

export const Input = styled.input``;

export const Button = styled.button`
  margin-top: 12px;
`;

export const Divider = styled.div`
  margin: 16px 0;
  gap: 12px;

  color: ${({ theme }) => theme.colors.text.placeholder};

  &::before,
  &::after {
    content: "";
    flex: 1;
    height: 1px;
  }
`;

export const OAuthButton = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px 12px;
  gap: 8px;
  border-radius: 12px;

  font-weight: 500;
  color: ${({ theme }) => theme.colors.text.primary};
  cursor: pointer;
  transition:
    background 0.18s ease,
    border-color 0.18s ease,
    transform 0.16s ease,
    box-shadow 0.18s ease;

  img {
    width: 18px;
    height: 18px;
    opacity: 0.85;
  }

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  }

  &:active {
    transform: translateY(0);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
  }

  & + & {
    margin-top: 6px;
  }
`;

export const ErrorText = styled.p`
  margin-top: 4px;

  color: ${({ theme }) => theme.colors.text.error};
`;
