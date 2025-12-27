import styled from "styled-components";

export const SectionIntro = styled.div`
  margin-bottom: 140px;
`;

export const SectionTitle = styled.div`
  font-size: 13px;
  letter-spacing: 0.42em;
  text-transform: uppercase;
  opacity: 0.55;
  margin-bottom: 14px;
`;

export const SectionHeadline = styled.h1`
  font-size: 56px;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  line-height: 1.15;
`;

export const HeroGallery = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 60px;
  margin-bottom: 140px;
`;

export const HeroImage = styled.div`
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 40px 140px rgba(0, 0, 0, 0.15);
  aspect-ratio: 3 / 4;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

export const PageRoot = styled.div`
  margin: 0 auto;
  padding: 120px 0 200px;
`;

export const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 60px;
`;

export const Card = styled.div`
  padding: 56px 64px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.75);
  backdrop-filter: blur(14px);
  box-shadow:
    0 40px 120px rgba(0, 0, 0, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.7);
`;

export const Title = styled.div`
  font-size: 12px;
  letter-spacing: 0.42em;
  text-transform: uppercase;
  opacity: 0.6;
  margin-bottom: 10px;
`;

export const Subtitle = styled.div`
  font-size: 24px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  margin-bottom: 32px;
`;

export const Text = styled.div`
  font-size: 16px;
  line-height: 2;
  letter-spacing: 0.12em;
  white-space: pre-line;
`;
