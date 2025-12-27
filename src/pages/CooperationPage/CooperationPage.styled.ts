import styled from "styled-components";

export const PageRoot = styled.div`
  background: #f7f7f7;
  padding: 60px 0 140px;
  display: flex;
  flex-direction: column;
  gap: 140px;
`;

export const Hero = styled.section`
  padding: 0 8vw;
  display: flex;
  align-items: center;
`;

export const HeroContent = styled.div`
  width: 100%;

  h1 {
    font-size: 48px;
    line-height: 1.05;
    margin-bottom: 36px;
    font-weight: 500;
    letter-spacing: -0.02em;
    text-align: center;
  }

  p {
    font-size: 18px;
    opacity: 0.75;
    margin-bottom: 60px;
    line-height: 1.8;
    letter-spacing: 0.08em;
  }
`;

export const HeroActions = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 60px;

  small {
    display: block;
    margin-bottom: 18px;
    font-size: 12px;
    letter-spacing: 0.32em;
    text-transform: uppercase;
    opacity: 0.5;
  }

  button {
    width: 100%;
    padding: 20px 42px;
    border-radius: 999px;
    border: 1px solid #111;
    background: #111;
    color: #fff;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    cursor: pointer;
    transition: 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .outline {
    background: transparent;
    color: #111;
  }

  button:hover {
    transform: translateY(-3px);
    box-shadow: 0 44px 120px rgba(0, 0, 0, 0.18);
  }

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    gap: 32px;
  }
`;

export const Section = styled.section`
  padding: 0 8vw;
`;

export const SectionIntro = styled.div`
  margin-bottom: 70px;

  h2 {
    font-size: clamp(26px, 3vw, 42px);
    letter-spacing: 0.34em;
    text-transform: uppercase;
    margin-bottom: 14px;
  }

  span {
    font-size: 13px;
    opacity: 0.55;
    letter-spacing: 0.24em;
    text-transform: uppercase;
  }
`;

export const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 32px;
  margin: 80px 0;
`;

export const FeatureCard = styled.div`
  padding: 40px;
  border-radius: 26px;

  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(18px);
  box-shadow: 0 30px 90px rgba(0, 0, 0, 0.06);

  font-size: 14px;
  letter-spacing: 0.12em;
  line-height: 1.9;
`;

export const Transition = styled.p`
  margin-top: 80px;
  font-size: 16px;
  line-height: 2;
  opacity: 0.75;
  letter-spacing: 0.12em;
`;

export const BrandsCarousel = styled.div`
  position: relative;
  overflow: hidden;
  padding: 60px 0;

  &::before,
  &::after {
    content: "";
    position: absolute;
    top: 0;
    width: 140px;
    height: 100%;
    z-index: 2;
    pointer-events: none;
  }

  &::before {
    left: 0;
    background: linear-gradient(to right, #f7f7f7 0%, transparent 100%);
  }

  &::after {
    right: 0;
    background: linear-gradient(to left, #f7f7f7 0%, transparent 100%);
  }
`;

export const BrandsTrack = styled.div`
  display: flex;
  gap: 64px;
  width: max-content;
  animation: loop 34s linear infinite;

  @keyframes loop {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(-50%);
    }
  }
`;

export const BrandLogo = styled.div`
  width: 160px;
  height: 160px;
  border-radius: 24px;

  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(14px);
  box-shadow: 0 22px 60px rgba(0, 0, 0, 0.06);

  display: flex;
  align-items: center;
  justify-content: center;

  img {
    max-width: 140px;
    max-height: 60px;
    object-fit: contain;
    opacity: 0.8;
  }
`;
