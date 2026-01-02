import styled, { keyframes } from "styled-components";

const easeOut = "cubic-bezier(0.16, 1, 0.3, 1)";

const cardIn = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

export const Root = styled.section`
  position: relative;
  height: 100%;
  overflow: visible;
`;

export const Grid = styled.div`
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr;
  align-items: end;
  padding: 24px;
  gap: 28px;
`;

export const Card = styled.article<{ $float: "up" | "down" }>`
  position: relative;
  height: 100%;
  overflow: hidden;
  cursor: pointer;
  opacity: 0;
  animation: ${cardIn} 0.9s ${easeOut} both;

  &:hover img {
    transform: scale(1.06);
  }
`;

export const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 1.2s ${easeOut};
`;

export const Overlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.15) 0%, rgba(0, 0, 0, 0.25) 100%);
`;

export const Label = styled.div`
  position: absolute;
  bottom: 36px;
  left: 40px;
  padding: 10px 12px;
  border-radius: 6px;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: #fff;

  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
`;
