import { useField } from "formik";
import type React from "react";

import { StyledInput } from "./FieldInput.styled";

export type FieldInputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  name: string;
};

export function FieldInput({ name, id, ...props }: FieldInputProps) {
  const [field, meta] = useField(name);

  const hasError = Boolean(meta.touched && meta.error);
  const inputId = id ?? name;
  const errorId = `${inputId}-error`;

  return (
    <StyledInput
      id={inputId}
      {...props}
      {...field}
      $hasError={hasError}
      aria-invalid={hasError}
      aria-describedby={hasError ? errorId : undefined}
    />
  );
}
