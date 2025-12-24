import styled from "styled-components";

export const Button = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;

  padding: 12px 20px;
  border-radius: 999px;

  background: #242424;
  border: none;
  cursor: pointer;

  transition: 0.2s ease;

  span {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #ffffff;

    @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
      display: none;
    }
  }
`;
