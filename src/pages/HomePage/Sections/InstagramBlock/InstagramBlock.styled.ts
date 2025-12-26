import styled from "styled-components";

export const Section = styled.section`
  padding: 60px 0;
  background: #fff;
  text-align: center;
`;

export const Header = styled.div`
  margin-bottom: 60px;
`;

export const Title = styled.h2`
  font-size: 24px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  font-weight: 600;
`;

export const Subtitle = styled.div`
  margin-top: 10px;
  font-size: 16px;
  letter-spacing: 0.22em;
  opacity: 0.6;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 28px;
`;

export const Card = styled.a`
  position: relative;
  overflow: hidden;
  border-radius: 12px;
  aspect-ratio: 1 / 1;
  background: #e7e2da;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 1.4s cubic-bezier(0.16, 1, 0.3, 1);
  }

  &:hover img {
    transform: scale(1.08);
  }
`;

export const Footer = styled.div`
  margin-top: 70px;
`;

export const Button = styled.a`
  display: inline-block;
  padding: 18px 48px;
  border-radius: 12px;
  background: #111;
  color: #fff;
  letter-spacing: 0.32em;
  font-size: 12px;
  text-transform: uppercase;
  text-decoration: none;
  margin-bottom: 40px;
`;
