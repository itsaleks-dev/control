import styled, { keyframes } from "styled-components";

const ease = "cubic-bezier(0.16,1,0.3,1)";

const cardIn = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
`;

export const Root = styled.section`
  margin-top: 60px;
  position: relative;
  height: 560px;
  overflow: visible;
`;

export const Grid = styled.div`
  position: absolute;
  inset: 40px;
  z-index: 2;

  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;

  z-index: 1;
`;

export const Card = styled.article`
  position: relative;
  height: 100%;
  z-index: 3;
  overflow: visible;
  cursor: pointer;
  border-radius: 8px;

  box-shadow: 0 40px 120px rgba(0, 0, 0, 0.5);

  opacity: 0;
  animation: ${cardIn} 1s ${ease} both;

  &:hover img {
    transform: scale(1.08);
  }
`;

export const Image = styled.img`
  position: absolute;
  left: 0;
  right: 0;
  top: -20px;
  bottom: -20px;

  width: 100%;
  height: calc(100% + 40px);
  object-fit: contain;

  transition: transform 1.2s ${ease};
`;

export const Overlay = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
`;

export const Label = styled.div`
  position: absolute;
  top: 10%;
  left: 20px;

  padding: 12px 18px;
  border-radius: 8px;

  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.35em;
  text-transform: uppercase;
  color: #fff;

  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);

  background: linear-gradient(180deg, rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.5));
  box-shadow:
    0 8px 32px rgba(0, 0, 0, 0.35),
    inset 0 1px 0 rgba(255, 255, 255, 0.15);

  pointer-events: none;
`;
