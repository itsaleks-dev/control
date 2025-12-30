import { useAppDispatch } from "@/app/store/hooks";

import { closeConsultation } from "@/features/consultation/model";

import { CONSULTATION_SUCCESS_TEXT } from "./ConsultationSuccess.text";

import * as S from "./ConsultationSuccess.styled";

export function ConsultationSuccess() {
  const dispatch = useAppDispatch();

  return (
    <S.Wrapper role="dialog" aria-modal="true">
      <S.Title>{CONSULTATION_SUCCESS_TEXT.TITLE}</S.Title>

      <S.Text>{CONSULTATION_SUCCESS_TEXT.MESSAGE}</S.Text>

      <S.Button
        type="button"
        onClick={() => dispatch(closeConsultation())}
        aria-label={CONSULTATION_SUCCESS_TEXT.CLOSE}
      >
        {CONSULTATION_SUCCESS_TEXT.CLOSE}
      </S.Button>
    </S.Wrapper>
  );
}
