import styled from "styled-components";

export const Button = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;

  img {
    ${({ theme }) => theme.mixins.iconsSize};
    display: block;
    filter: ${({ theme }) => (theme.mode === "dark" ? "invert(1) brightness(1.2)" : "none")};
  }
`;
