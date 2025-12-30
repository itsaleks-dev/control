import { FormSchema } from "@/shared/ui/Form";

import { REGISTER_VALIDATION_TEXT } from "@/features/auth/ui/texts";

export const registerForm: FormSchema = {
  title: "Реєстрація",
  submitLabel: "Створити акаунт",

  method: "POST",
  validateBeforeSubmit: true,

  fields: [
    {
      name: "name",
      label: "Ім'я",
      type: "text",
      required: true,
      minLength: 2,
      placeholder: "Ваше ім'я",
    },

    {
      name: "email",
      label: "Email",
      type: "email",
      required: true,
      placeholder: "name@example.com",
      pattern: {
        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: REGISTER_VALIDATION_TEXT.EMAIL_INVALID,
      },
    },

    {
      name: "password",
      label: "Пароль",
      type: "password",
      required: true,
      minLength: 6,
      placeholder: "Введіть пароль",
    },

    {
      name: "confirmPassword",
      label: "Підтвердіть пароль",
      type: "password",
      required: true,
      minLength: 6,
      placeholder: "Повторіть пароль",
    },
  ],

  initialValues: {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  },

  validate(values) {
    const errors: Record<string, string> = {};

    if (
      typeof values.password === "string" &&
      typeof values.confirmPassword === "string" &&
      values.password !== values.confirmPassword
    ) {
      errors.confirmPassword = REGISTER_VALIDATION_TEXT.PASSWORDS_NOT_MATCH;
    }

    return errors;
  },
};
