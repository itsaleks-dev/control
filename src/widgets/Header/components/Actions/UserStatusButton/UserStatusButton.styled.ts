import styled from "styled-components";

export const Button = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;

  padding: 6px 14px;
  border-radius: 999px;

  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(0, 0, 0, 0.12);
  cursor: pointer;

  transition: 0.2s ease;

  span {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.text.muted};

    @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
      display: none;
    }
  }

  &:hover {
    background: rgba(0, 0, 0, 0.08);
    border-color: rgba(0, 0, 0, 0.2);

    span {
      color: ${({ theme }) => theme.colors.text.primary};
    }
  }
`;
