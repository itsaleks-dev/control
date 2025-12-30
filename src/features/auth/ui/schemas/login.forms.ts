import { FormSchema } from "@/shared/ui/Form";

import { LOGIN_VALIDATION_TEXT } from "@/features/auth/ui/texts";

export const loginForm: FormSchema = {
  title: "Вхід",
  submitLabel: "Увійти",

  method: "POST",
  validateBeforeSubmit: true,

  fields: [
    {
      name: "email",
      label: "Email",
      type: "email",
      required: true,
      placeholder: "name@example.com",
      pattern: {
        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: LOGIN_VALIDATION_TEXT.EMAIL_INVALID,
      },
    },

    {
      name: "password",
      label: "Пароль",
      type: "password",
      required: true,
      minLength: 6,
      pattern: {
        value: /^.{6,}$/,
        message: LOGIN_VALIDATION_TEXT.PASSWORD_MIN,
      },
    },
  ],

  initialValues: {
    email: "",
    password: "",
  },
};
