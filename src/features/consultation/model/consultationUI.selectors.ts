import type { RootState } from "@/app/store";

export const selectConsultationModal = (state: RootState) => state.consultationUI.modal;
