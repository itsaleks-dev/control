import styled, { keyframes, css } from "styled-components";
import { Link } from "react-router-dom";

const ease = "cubic-bezier(0.16,1,0.3,1)";

const idleFloat = keyframes`
  0%   { transform: scale(1.02) translateY(0); }
  50%  { transform: scale(1.035) translateY(-1px); }
  100% { transform: scale(1.02) translateY(0); }
`;

export const Item = styled.div<{ $active: boolean }>`
  flex: 0 0 340px;
  height: 340px;
  position: relative;
  cursor: pointer;
`;

export const CardLink = styled(Link)`
  display: block;
  width: 100%;
  height: 100%;
`;

export const Card = styled.article<{ $active: boolean }>`
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: #000;

  transform: scale(${({ $active }) => ($active ? 1.08 : 0.94)});
  filter: brightness(${({ $active }) => ($active ? 1 : 0.9)});

  transition:
    transform 0.9s cubic-bezier(0.16, 1, 0.3, 1),
    filter 1.1s cubic-bezier(0.16, 1, 0.3, 1);
`;

export const Image = styled.img<{ $active: boolean }>`
  position: absolute;
  inset: -12%;
  width: 124%;
  height: 124%;
  object-fit: cover;
  object-position: center 38%;
  will-change: transform;

  ${({ $active }) =>
    !$active &&
    css`
      animation: ${idleFloat} 26s ease-in-out infinite;
    `}
`;

export const Overlay = styled.div`
  position: absolute;
  inset: 0;
`;

export const Label = styled.div<{ $active: boolean }>`
  position: absolute;
  left: 50%;
  bottom: 32px;
  transform: translateX(-50%) translateY(${({ $active }) => ($active ? "0" : "12px")});

  min-width: 88%;
  text-align: center;

  padding: 16px 24px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.42em;
  text-transform: uppercase;
  color: #fff;

  background: rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(10px);

  opacity: ${({ $active }) => ($active ? 1 : 0)};
  transition:
    opacity 0.45s ${ease},
    transform 0.45s ${ease};
`;
