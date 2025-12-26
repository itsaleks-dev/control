import styled from "styled-components";
import { Link } from "react-router-dom";

export const Rail = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 28px 0 10px;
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
  font-size: 24px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  font-weight: 600;
`;

export const Subtitle = styled.div`
  font-size: 16px;
  letter-spacing: 0.22em;
  opacity: 0.75;
`;

export const Pill = styled(Link)`
  min-width: auto;
  height: 60px;
  border-radius: 8px;
  padding: 0 28px;

  display: flex;
  align-items: center;
  gap: 14px;

  background: #0f0f0f;
  color: #fff;
  text-decoration: none;
`;

export const Index = styled.span`
  font-size: 11px;
  letter-spacing: 0.4em;
  opacity: 0.5;
`;

export const Label = styled.div`
  font-size: 13px;
  letter-spacing: 0.32em;
  text-transform: uppercase;
  white-space: nowrap;
  line-height: 1;
`;
