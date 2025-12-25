import styled, { keyframes } from "styled-components";

export const Section = styled.section`
  padding: 160px 0;
`;

export const Header = styled.div`
  padding-bottom: 24px;
`;

export const Title = styled.h2`
  font-size: 24px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  font-weight: 600;
  margin-bottom: 2px;
`;

export const Subtitle = styled.div`
  font-size: 16px;
  letter-spacing: 0.22em;
  opacity: 0.65;
`;

const scroll = keyframes`
  from { transform: translateY(0); }
  to   { transform: translateY(-50%); }
`;

export const Root = styled.div`
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 140px;
`;

export const Left = styled.div`
  height: 420px;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

export const Featured = styled.div`
  font-size: 28px;
  line-height: 1.35;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  font-weight: 600;
`;

export const Author = styled.div`
  margin-top: 28px;
  font-size: 12px;
  letter-spacing: 0.38em;
  opacity: 0.55;

  span {
    display: block;
    margin-top: 6px;
    opacity: 0.35;
  }
`;

export const Right = styled.div`
  height: 420px;
  overflow: hidden;
  position: relative;
`;

export const Track = styled.div`
  position: absolute;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 28px;
  animation: ${scroll} 38s linear infinite;
`;

export const Item = styled.div`
  padding-left: 26px;
  border-left: 1px solid rgba(0, 0, 0, 0.15);

  p {
    font-size: 14px;
    line-height: 1.7;
    opacity: 0.75;
  }

  span {
    display: block;
    margin-top: 8px;
    font-size: 11px;
    letter-spacing: 0.35em;
    opacity: 0.4;
  }
`;
