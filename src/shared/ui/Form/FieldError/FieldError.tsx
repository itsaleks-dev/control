import { ErrorMessage } from "formik";

import { ErrorText } from "./FieldError.styled";

type FieldErrorProps = {
  name: string;
};

export function FieldError({ name }: FieldErrorProps) {
  return <ErrorMessage name={name} component={ErrorText} />;
}
