import styled from "styled-components";

export const Button = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;

  img {
    width: 36px;
    height: 36px;
    display: block;
    filter: ${({ theme }) => (theme.mode === "dark" ? "invert(1) brightness(1.2)" : "none")};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    display: none;
  }
`;
