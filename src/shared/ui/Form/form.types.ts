export type FormFieldType =
  | "text"
  | "email"
  | "password"
  | "textarea"
  | "number"
  | "checkbox"
  | "radio"
  | "select"
  | "search"
  | "phone"
  | "file";

export type FormFieldOption = {
  value: string | number;
  label: string;
};

export type FormField = {
  name: string;
  label?: string;
  type: FormFieldType;
  placeholder?: string;
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  options?: ReadonlyArray<FormFieldOption>;
  pattern?: {
    value: RegExp;
    message?: string;
  };
  readonly?: boolean;
  multiple?: boolean;
};

export type FormValues = Record<string, unknown>;

export type FormErrors = Record<string, string>;

export type FormSchema = {
  title?: string;
  submitLabel: string;
  fields: FormField[];
  initialValues?: FormValues;
  showReset?: boolean;
  method?: "POST" | "PUT" | "PATCH";
  validateBeforeSubmit?: boolean;

  validate?: (values: FormValues) => FormErrors;
};
