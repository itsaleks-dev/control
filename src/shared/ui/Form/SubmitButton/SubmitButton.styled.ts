import styled from "styled-components";

export const Button = styled.button<{ $loading: boolean }>`
  width: 100%;
  margin-top: 12px;
  padding: 12px 18px;

  border-radius: 12px;
  border: none;
  background: #111;
  color: #fff;

  font-size: 14px;
  font-weight: 500;

  cursor: ${({ $loading }) => ($loading ? "not-allowed" : "pointer")};
  opacity: ${({ $loading }) => ($loading ? 0.6 : 1)};

  transition: opacity 0.2s ease;

  &:hover {
    opacity: ${({ $loading }) => ($loading ? 0.6 : 0.9)};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;
