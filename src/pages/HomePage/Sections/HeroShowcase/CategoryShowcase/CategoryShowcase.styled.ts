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

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    height: 80%;
    margin-top: 10px;
  }
`;

export const Grid = styled.div`
  position: absolute;
  inset: 0;

  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr;
  align-items: end;

  gap: 28px;
  padding: 24px;
`;

export const Card = styled.article<{ $float: "up" | "down" }>`
  position: relative;
  height: 100%;
  overflow: hidden;
  cursor: pointer;

  transform: translateY(${({ $float }) => ($float === "down" ? "40px" : "-40px")});
  opacity: 0;
  animation: ${cardIn} 0.9s ${easeOut} both;
  animation-delay: ${({ $float }) => ($float === "down" ? "0.35s" : "0.45s")};

  &:hover img {
    transform: scale(1.06);
  }

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    animation: none;
    transform: translateY(${({ $float }) => ($float === "down" ? "40px" : "-40px")});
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

  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.35em;
  text-transform: uppercase;
  color: #fff;
  border-radius: 8px;

  padding: 12px 18px;

  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);

  background: linear-gradient(180deg, rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.2));
  box-shadow:
    0 8px 32px rgba(0, 0, 0, 0.35),
    inset 0 1px 0 rgba(255, 255, 255, 0.15);

  pointer-events: none;
`;
