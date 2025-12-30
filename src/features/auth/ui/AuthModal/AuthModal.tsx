import { useCallback, useEffect } from "react";

import { useAppDispatch, useAppSelector } from "@/app/store/hooks";

import { closeAuthModal, openLogin, openRegister } from "@/features/auth/model";
import { LoginForm } from "@/features/auth/ui/LoginForm";
import { RegisterForm } from "@/features/auth/ui/RegisterForm";
import { AUTH_MODAL_TEXT } from "@/features/auth/ui/texts";

import { Overlay, ModalBox, Title, SwitchLink, CloseButton } from "./AuthModal.styled";

export function AuthModal() {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((s) => s.authUI.modal);
  const isOpen = Boolean(mode);

  const close = useCallback(() => dispatch(closeAuthModal()), [dispatch]);

  useEffect(() => {
    if (!isOpen) return;

    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };

    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, close]);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <Overlay onClick={close}>
      <ModalBox onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={close}>×</CloseButton>

        <Title>
          {mode === "login" ? AUTH_MODAL_TEXT.LOGIN_TITLE : AUTH_MODAL_TEXT.REGISTER_TITLE}
        </Title>

        {mode === "login" ? <LoginForm /> : <RegisterForm />}

        {mode === "login" ? (
          <SwitchLink onClick={() => dispatch(openRegister())}>
            {AUTH_MODAL_TEXT.SWITCH_TO_REGISTER}
          </SwitchLink>
        ) : (
          <SwitchLink onClick={() => dispatch(openLogin())}>
            {AUTH_MODAL_TEXT.SWITCH_TO_LOGIN}
          </SwitchLink>
        )}
      </ModalBox>
    </Overlay>
  );
}
