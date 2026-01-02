import styled from "styled-components";

export const Rail = styled.div`
  display: flex;
  gap: 28px;
  padding: 30px 0 10px;
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const Section = styled.section`
  padding: 100px 0;
`;

export const Header = styled.div`
  padding-bottom: 20px;
`;

export const Title = styled.h2`
  font-size: 20px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  font-weight: 600;
  margin-bottom: 6px;
`;

export const Subtitle = styled.div`
  font-size: 14px;
  font-weight: 400;
  letter-spacing: 0.2em;
`;
