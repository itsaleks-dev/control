import { FormSchema } from "@/shared/ui/Form";
import { REVIEW_MESSAGES } from "../config/review.messages";

export const reviewForm: FormSchema = {
  title: REVIEW_MESSAGES.FORM_TITLE,
  submitLabel: REVIEW_MESSAGES.SUBMIT_LABEL,
  validateBeforeSubmit: true,

  fields: [
    {
      name: "rating",
      label: REVIEW_MESSAGES.RATING_LABEL,
      type: "radio",
      required: true,
      options: REVIEW_MESSAGES.RATING_OPTIONS,
    },
    {
      name: "text",
      label: REVIEW_MESSAGES.TEXT_LABEL,
      type: "textarea",
      placeholder: REVIEW_MESSAGES.TEXT_PLACEHOLDER,
      minLength: REVIEW_MESSAGES.VALIDATION.TEXT_MIN,
      maxLength: REVIEW_MESSAGES.VALIDATION.TEXT_MAX,
    },
    {
      name: "photos",
      label: REVIEW_MESSAGES.PHOTOS_LABEL,
      type: "file",
      multiple: true,
    },
  ],
};
