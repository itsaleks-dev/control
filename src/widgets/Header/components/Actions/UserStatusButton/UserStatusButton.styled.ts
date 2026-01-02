import styled from "styled-components";
export const Wrapper = styled.div`
  position: relative;
`;

export const Button = styled.button`
  display: flex;
  align-items: center;
  padding: 8px 12px;
  border: none;
  border-radius: 12px;
  background: #242424;
  cursor: pointer;

  &:hover {
    transform: scale(1.05);
    transition: transform 0.25s ease-out;
  }

  span {
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.1em;
    color: #ffffff;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    display: none;
  }
`;

export const IconButton = styled.button`
  display: none;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border: none;
  background: none;

  img {
    width: 36px;
    height: 36px;
    display: block;
    filter: ${({ theme }) => (theme.mode === "dark" ? "invert(1) brightness(1.2)" : "none")};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    display: flex;
  }
`;
