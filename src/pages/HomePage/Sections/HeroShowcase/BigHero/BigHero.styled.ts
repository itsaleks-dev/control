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
  padding: 24px;
`;

export const Card = styled.article`
  position: relative;
  height: 100%;
  overflow: hidden;
  cursor: pointer;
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
  font-size: 36px;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #fff;

  span {
    opacity: 0;
    animation: ${revealLine} 0.9s ${easeOut} both;

    &:nth-child(1) {
      animation-delay: 0.15s;
    }
    &:nth-child(2) {
      animation-delay: 0.25s;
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
  font-weight: 600;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: #fff;
  animation: ${fadeUp} 0.9s ${easeOut} both;
  animation-delay: 0.45s;

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    animation: none;
  }
`;
