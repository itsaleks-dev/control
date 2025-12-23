import styled, { css, keyframes } from "styled-components";

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

export const StyledButton = styled.button<{
  $variant?: Variant;
  $size?: Size;
  $loading?: boolean;
}>`
  /* base */
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;

  border: none;
  border-radius: 999px;

  font-family: inherit;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;

  cursor: pointer;
  transition:
    background-color 0.15s ease,
    color 0.15s ease,
    box-shadow 0.15s ease,
    transform 0.12s ease,
    opacity 0.12s ease;

  /* sizes */
  ${({ $size }) =>
    $size === "sm"
      ? css`
          padding: 8px 14px;
          font-size: 12px;
        `
      : $size === "lg"
        ? css`
            padding: 14px 22px;
            font-size: 14px;
          `
        : css`
            padding: 10px 18px;
            font-size: 13px;
          `}

  /* variants */
  ${({ $variant }) => {
    switch ($variant) {
      case "secondary":
        return css`
          background: transparent;
          color: #333;
          border: 1px solid rgba(0, 0, 0, 0.14);

          &:hover:not(:disabled) {
            background: rgba(0, 0, 0, 0.04);
            border-color: rgba(0, 0, 0, 0.24);
          }

          &:active:not(:disabled) {
            background: rgba(0, 0, 0, 0.08);
          }
        `;

      case "ghost":
        return css`
          background: transparent;
          color: #666;

          &:hover:not(:disabled) {
            color: #111;
            background: rgba(0, 0, 0, 0.04);
          }

          &:active:not(:disabled) {
            background: rgba(0, 0, 0, 0.08);
          }
        `;

      default:
        return css`
          background: #000;
          color: #fff;

          text-transform: uppercase;
          letter-spacing: 0.06em;

          &:hover:not(:disabled) {
            background: #111;
            transform: translateY(-1px);
            box-shadow: 0 10px 24px rgba(0, 0, 0, 0.12);
          }

          &:active:not(:disabled) {
            transform: translateY(0);
            box-shadow: 0 6px 14px rgba(0, 0, 0, 0.18);
          }
        `;
    }
  }}

  /* disabled */
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    box-shadow: none;
    transform: none;
  }

  /* loading */
  ${({ $loading, $variant }) =>
    $loading &&
    css`
      pointer-events: none;
      opacity: 0.85;

      &::after {
        content: "";
        position: absolute;
        right: 12px;

        width: 16px;
        height: 16px;
        border-radius: 50%;

        border: 2px solid ${$variant === "primary" ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.35)"};

        border-top-color: transparent;
        animation: ${spin} 0.6s linear infinite;
      }
    `}
`;
