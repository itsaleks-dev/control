import styled from "styled-components";

export const MainLogo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;

  img {
    height: 24px;
    display: block;
  }
`;

export const Tagline = styled.span`
  font-size: 10px;
  font-weight: 300;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  white-space: nowrap;
  color: #242424;
`;
