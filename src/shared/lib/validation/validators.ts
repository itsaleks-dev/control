import { emailRegex, phoneRegex } from "./regex";

export const isValidContact = (value: string): boolean =>
  emailRegex.test(value) || phoneRegex.test(value);
