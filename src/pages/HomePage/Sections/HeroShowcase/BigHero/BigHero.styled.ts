import styled, { keyframes } from "styled-components";

const easeOut = "cubic-bezier(0.16, 1, 0.3, 1)";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const revealLine = keyframes`
  from { opacity: 0; transform: translateY(18px); filter: blur(6px); }
  to   { opacity: 1; transform: translateY(0); filter: blur(0); }
`;

const imageIn = keyframes`
  from { transform: scale(1.04); filter: saturate(0.9) contrast(0.95); }
  to   { transform: scale(1); filter: saturate(1) contrast(1); }
`;

const overlayIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;

const arrowsIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
`;

export const Root = styled.section`
  position: relative;
  height: 100%;
  overflow: visible;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    height: 80%;
  }
`;

export const Grid = styled.div`
  position: absolute;
  inset: 0;

  display: grid;
  grid-template-columns: 1fr;
  grid-template-rows: 1fr;
  align-items: end;

  padding: 24px;
`;

export const Card = styled.article`
  position: relative;
  height: 100%;
  overflow: hidden;
  cursor: pointer;
  border-radius: 0;
`;

export const Image = styled.div`
  position: absolute;
  inset: 0;

  background-image: url("/images/others/youre-kind-red.webp");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  animation: ${imageIn} 1.2s ${easeOut} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const Overlay = styled.div`
  position: absolute;
  inset: 0;

  background: linear-gradient(180deg, rgba(0, 0, 0, 0.15) 0%, rgba(0, 0, 0, 0.25) 100%);
  animation: ${overlayIn} 0.9s ${easeOut} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const Typography = styled.h1`
  position: absolute;
  left: 40px;
  bottom: 130px;

  display: flex;
  flex-direction: column;

  font-size: 48px;
  line-height: 1.1;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: #fff;
  font-weight: 600;

  span {
    opacity: 0;
    animation: ${revealLine} 0.9s ${easeOut} both;

    &:nth-child(1) {
      animation-delay: 0.15s;
    }
    &:nth-child(2) {
      animation-delay: 0.28s;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    span {
      opacity: 1;
      animation: none;
    }
  }
`;

export const Slogan = styled.div`
  position: absolute;
  left: 40px;
  bottom: 44px;

  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.45em;
  text-transform: uppercase;
  color: #fff;

  opacity: 0;
  animation: ${fadeUp} 0.9s ${easeOut} both;
  animation-delay: 0.45s;

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    animation: none;
  }
`;

export const Arrows = styled.div`
  position: absolute;
  right: 40px;
  bottom: 34px;

  display: flex;
  gap: 16px;

  opacity: 0;
  animation: ${arrowsIn} 0.9s ${easeOut} both;
  animation-delay: 0.55s;

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    animation: none;
  }

  button {
    width: 44px;
    height: 44px;
    border-radius: 999px;

    border: 1px solid rgba(255, 255, 255, 0.35);
    background: rgba(0, 0, 0, 0.15);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);

    color: #fff;
    font-size: 22px;
    cursor: pointer;

    transition:
      transform 0.25s ${easeOut},
      background 0.25s ${easeOut},
      border-color 0.25s ${easeOut};

    &:hover {
      background: rgba(255, 255, 255, 0.08);
      border-color: rgba(255, 255, 255, 0.55);
      transform: translateY(-1px);
    }

    &:active {
      transform: translateY(0);
    }
  }
`;
