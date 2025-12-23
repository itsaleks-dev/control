import type React from "react";
import { useFormikContext } from "formik";

import { Button } from "./SubmitButton.styled";

export type SubmitButtonProps = {
  children: React.ReactNode;
};

export function SubmitButton({ children }: SubmitButtonProps) {
  const { isSubmitting, isValid } = useFormikContext();

  const disabled = isSubmitting || !isValid;

  return (
    <Button type="submit" disabled={disabled} $loading={isSubmitting} aria-busy={isSubmitting}>
      {children}
    </Button>
  );
}
