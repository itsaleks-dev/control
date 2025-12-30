import * as Yup from "yup";

import { LOGIN_VALIDATION_TEXT } from "@/features/auth/ui/texts";

export const loginSchema = Yup.object({
  email: Yup.string()
    .email(LOGIN_VALIDATION_TEXT.EMAIL_INVALID)
    .required(LOGIN_VALIDATION_TEXT.REQUIRED),

  password: Yup.string()
    .min(6, LOGIN_VALIDATION_TEXT.PASSWORD_MIN)
    .required(LOGIN_VALIDATION_TEXT.REQUIRED),
});
