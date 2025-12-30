import { Formik, Form } from "formik";

import { useAppDispatch, useAppSelector } from "@/app/store/hooks";

import { loginSchema } from "@/features/auth/ui/schemas/login.schema";
import { login } from "@/features/auth/model";
import { selectAuthState } from "@/features/auth/model/auth.selectors";
import { useRedirectAfterLogin } from "@/features/auth/hooks";

import { FieldInput, FieldError, SubmitButton } from "@/shared/ui/Form";

import { LOGIN_FORM_TEXT } from "@/features/auth/ui/texts/loginForm.text";
import { Divider, OAuthButton, ErrorText } from "./LoginForm.styled";

export function LoginForm() {
  const dispatch = useAppDispatch();
  const { status, error } = useAppSelector(selectAuthState);
  const { redirect } = useRedirectAfterLogin();

  return (
    <Formik
      initialValues={{ email: "", password: "" }}
      validationSchema={loginSchema}
      onSubmit={async (values, { setSubmitting }) => {
        try {
          await dispatch(login(values)).unwrap();
          redirect();
        } finally {
          setSubmitting(false);
        }
      }}
    >
      <Form>
        <FieldInput name="email" placeholder={LOGIN_FORM_TEXT.EMAIL_PLACEHOLDER} />
        <FieldError name="email" />

        <FieldInput
          name="password"
          type="password"
          placeholder={LOGIN_FORM_TEXT.PASSWORD_PLACEHOLDER}
        />
        <FieldError name="password" />

        {error && <ErrorText>{error}</ErrorText>}

        <SubmitButton>
          {status === "loading" ? LOGIN_FORM_TEXT.SUBMIT_LOADING : LOGIN_FORM_TEXT.SUBMIT}
        </SubmitButton>

        <Divider>{LOGIN_FORM_TEXT.DIVIDER}</Divider>

        <OAuthButton>
          <img src="/icons/google.svg" />
          {LOGIN_FORM_TEXT.OAUTH_GOOGLE}
        </OAuthButton>

        <OAuthButton>
          <img src="/icons/apple.svg" />
          {LOGIN_FORM_TEXT.OAUTH_APPLE}
        </OAuthButton>
      </Form>
    </Formik>
  );
}
