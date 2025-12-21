import type { ButtonHTMLAttributes } from "react";
import { StyledButton } from "./Button.styled";
type ButtonVariant = "primary" | "secondary" | "ghost";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  isLoading?: boolean;
};

export function Button({
  children,
  variant = "primary",
  isLoading = false,
  disabled,
  ...props
}: Props) {
  return (
    <StyledButton data-variant={variant} disabled={disabled || isLoading} {...props}>
      {isLoading ? "..." : children}
    </StyledButton>
  );
}
