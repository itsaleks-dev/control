import styled, { keyframes } from "styled-components";

import type { SkeletonProps } from "./Skeleton";

const shimmer = keyframes`
  0% { background-position: -200px 0; }
  100% { background-position: 200px 0; }
`;

function toCssSize(value?: string | number) {
  if (value === undefined) return undefined;
  return typeof value === "number" ? `${value}px` : value;
}

export const SkeletonBlock = styled.div<SkeletonProps>`
  background: #e9e7e5;
  background-image: linear-gradient(90deg, #e9e7e5 0%, #f4f3f2 50%, #e9e7e5 100%);

  background-size: 200px 100%;
  animation: ${shimmer} 1.2s infinite;
  will-change: background-position;

  width: ${({ width }) => toCssSize(width) || "100%"};
  height: ${({ height }) => toCssSize(height) || "20px"};
  border-radius: ${({ radius }) => toCssSize(radius) || "8px"};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
