import styled, { keyframes } from "styled-components";

const ease = "cubic-bezier(0.16,1,0.3,1)";

const cardIn = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
`;

export const Root = styled.section`
  position: relative;
  margin-top: 100px;
  height: 500px;
  overflow: visible;
`;

export const Grid = styled.div`
  position: absolute;
  inset: 30px;
  z-index: 2;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  z-index: 1;
`;

export const Card = styled.article`
  position: relative;
  overflow: visible;
  border-radius: 6px;
  height: 100%;
  z-index: 3;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);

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

  transition: transform 1.1s ${ease};
`;

export const Overlay = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
`;

export const Label = styled.div`
  position: absolute;
  bottom: 10%;
  left: 50px;
  padding: 10px 12px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  background: rgba(0, 0, 0, 0.5);
  color: #fff;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  pointer-events: none;
`;
