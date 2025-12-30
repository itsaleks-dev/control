import * as Yup from "yup";

import { REGISTER_VALIDATION_TEXT as T } from "@/features/auth/ui/texts";

export const registerSchema = Yup.object({
  name: Yup.string().min(2, T.NAME_MIN).required(T.REQUIRED),

  phone: Yup.string().optional(),

  email: Yup.string().email(T.EMAIL_INVALID).required(T.REQUIRED),

  password: Yup.string().min(6, T.PASSWORD_MIN).required(T.REQUIRED),

  password2: Yup.string()
    .oneOf([Yup.ref("password")], T.PASSWORDS_NOT_MATCH)
    .required(T.CONFIRM_REQUIRED),
});
