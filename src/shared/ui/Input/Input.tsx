import type { InputHTMLAttributes } from "react";

import { Wrapper, Label, StyledInput, ErrorText } from "./Input.styled";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

export function Input({ label, error, ...props }: Props) {
  return (
    <Wrapper>
      {label && <Label>{label}</Label>}
      <StyledInput {...props} />
      {error && <ErrorText>{error}</ErrorText>}
    </Wrapper>
  );
}
