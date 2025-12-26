import styled from "styled-components";
export const Rail = styled.div`
  display: flex;
  align-items: flex-end;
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
  padding: 120px 0;
`;

export const Header = styled.div`
  padding-bottom: 20px;
`;

export const Title = styled.h2`
  font-size: 24цpx;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  font-weight: 600;
  margin-bottom: 1px;
`;

export const Subtitle = styled.div`
  font-size: 16px;
  font-weight: 400;
  letter-spacing: 0.22em;
`;
