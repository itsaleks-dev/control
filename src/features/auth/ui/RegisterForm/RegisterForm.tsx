import { Formik, Form } from "formik";

import { useAppDispatch, useAppSelector } from "@/app/store/hooks";

import { registerSchema } from "@/features/auth/ui/schemas/register.schema";
import { register } from "@/features/auth";
import { selectAuthState } from "@/features/auth/model/auth.selectors";
import { useRedirectAfterLogin } from "@/features/auth/hooks";

import { FieldInput, FieldError, SubmitButton } from "@/shared/ui/Form";
import { REGISTER_FORM_TEXT } from "@/features/auth/ui/texts/registerForm.text";

import { ErrorText, Divider } from "./RegisterForm.styled";

export function RegisterForm() {
  const dispatch = useAppDispatch();
  const { status, error } = useAppSelector(selectAuthState);
  const { redirect } = useRedirectAfterLogin();

  return (
    <Formik
      initialValues={{
        name: "",
        phone: "",
        email: "",
        password: "",
        password2: "",
      }}
      validationSchema={registerSchema}
      onSubmit={async (values, { setSubmitting }) => {
        try {
          await dispatch(
            register({
              name: values.name,
              phone: values.phone,
              email: values.email,
              password: values.password,
            }),
          ).unwrap();

          redirect();
        } finally {
          setSubmitting(false);
        }
      }}
    >
      <Form>
        <FieldInput name="name" placeholder={REGISTER_FORM_TEXT.NAME_PLACEHOLDER} />
        <FieldError name="name" />

        <FieldInput name="phone" placeholder={REGISTER_FORM_TEXT.PHONE_PLACEHOLDER} />
        <FieldError name="phone" />

        <FieldInput name="email" placeholder={REGISTER_FORM_TEXT.EMAIL_PLACEHOLDER} />
        <FieldError name="email" />

        <FieldInput
          name="password"
          type="password"
          placeholder={REGISTER_FORM_TEXT.PASSWORD_PLACEHOLDER}
        />
        <FieldError name="password" />

        <FieldInput
          name="password2"
          type="password"
          placeholder={REGISTER_FORM_TEXT.PASSWORD2_PLACEHOLDER}
        />
        <FieldError name="password2" />

        {error && <ErrorText>{error}</ErrorText>}

        <SubmitButton>
          {status === "loading" ? REGISTER_FORM_TEXT.SUBMIT_LOADING : REGISTER_FORM_TEXT.SUBMIT}
        </SubmitButton>

        <Divider />
      </Form>
    </Formik>
  );
}
