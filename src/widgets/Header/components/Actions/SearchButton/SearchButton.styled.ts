import styled from "styled-components";

export const Button = styled.button`
  border: none;
  background: none;
  cursor: pointer;

  img {
    width: 34px;
    height: 34px;
    display: block;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    display: none;
  }
`;
