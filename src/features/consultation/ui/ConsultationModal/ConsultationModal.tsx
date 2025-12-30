import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { useAppDispatch, useAppSelector } from "@/app/store/hooks";

import { closeConsultation, showConsultationSuccess } from "@/features/consultation/model";
import { selectConsultationModal } from "@/features/consultation/model";
import { useToast } from "@/features/toast";

import { nameRegex } from "@/shared/lib/validation";
import { isValidContact } from "@/shared/lib/validation/validators";

import { CONSULTATION_TEXT } from "./ConsultationModal.text";

import * as S from "./ConsultationModal.styled";

type FormValues = {
  name: string;
  contact: string;
  message: string;
};

export function ConsultationModal() {
  const dispatch = useAppDispatch();
  const toast = useToast();
  const modal = useAppSelector(selectConsultationModal);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isValid },
  } = useForm<FormValues>({
    mode: "onChange",
    defaultValues: { name: "", contact: "", message: "" },
  });

  useEffect(() => {
    if (modal === "closed") return;

    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") dispatch(closeConsultation());
    };

    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [modal, dispatch]);

  if (modal === "closed") return null;

  const onSubmit = async (data: FormValues) => {
    console.log("Consultation form data:", data);

    await new Promise((r) => setTimeout(r, 1000));

    toast.success(CONSULTATION_TEXT.TOAST_SUCCESS);
    dispatch(showConsultationSuccess());
    reset();
  };

  return (
    <S.Overlay onClick={() => dispatch(closeConsultation())}>
      <S.ModalBox onClick={(e) => e.stopPropagation()}>
        <S.CloseButton
          type="button"
          onClick={() => dispatch(closeConsultation())}
          aria-label={CONSULTATION_TEXT.CLOSE}
        >
          ×
        </S.CloseButton>

        <S.Title>{CONSULTATION_TEXT.TITLE}</S.Title>

        <S.Form onSubmit={handleSubmit(onSubmit)}>
          <S.Field>
            <S.Label htmlFor="name">{CONSULTATION_TEXT.NAME_LABEL}</S.Label>
            <S.Input
              id="name"
              {...register("name", {
                required: CONSULTATION_TEXT.NAME_REQUIRED,
                validate: (v) => nameRegex.test(v.trim()) || CONSULTATION_TEXT.NAME_INVALID,
              })}
              placeholder={CONSULTATION_TEXT.NAME_PLACEHOLDER}
              aria-invalid={!!errors.name}
            />
            {errors.name && <S.Error>{errors.name.message}</S.Error>}
          </S.Field>

          <S.Field>
            <S.Label htmlFor="contact">{CONSULTATION_TEXT.CONTACT_LABEL}</S.Label>
            <S.Input
              id="contact"
              {...register("contact", {
                required: CONSULTATION_TEXT.CONTACT_REQUIRED,
                validate: (v) => isValidContact(v) || CONSULTATION_TEXT.CONTACT_INVALID,
              })}
              placeholder={CONSULTATION_TEXT.CONTACT_PLACEHOLDER}
              aria-invalid={!!errors.contact}
            />
            {errors.contact && <S.Error>{errors.contact.message}</S.Error>}
          </S.Field>

          <S.Field>
            <S.Label htmlFor="message">{CONSULTATION_TEXT.MESSAGE_LABEL}</S.Label>
            <S.Textarea
              id="message"
              {...register("message", {
                required: CONSULTATION_TEXT.MESSAGE_REQUIRED,
                minLength: {
                  value: 10,
                  message: CONSULTATION_TEXT.MESSAGE_MIN,
                },
              })}
              placeholder={CONSULTATION_TEXT.MESSAGE_PLACEHOLDER}
              aria-invalid={!!errors.message}
            />
            {errors.message && <S.Error>{errors.message.message}</S.Error>}
          </S.Field>

          <S.Submit disabled={!isValid || isSubmitting}>
            {isSubmitting ? CONSULTATION_TEXT.SUBMIT_LOADING : CONSULTATION_TEXT.SUBMIT}
          </S.Submit>
        </S.Form>
      </S.ModalBox>
    </S.Overlay>
  );
}
