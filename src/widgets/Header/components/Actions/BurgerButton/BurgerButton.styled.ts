import styled from "styled-components";

export const Button = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  display: none;

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    display: block;
  }

  img {
    width: 30px;
    height: 30px;
    display: block;
    filter: ${({ theme }) => (theme.mode === "dark" ? "invert(1) brightness(1.2)" : "none")};
  }
`;
