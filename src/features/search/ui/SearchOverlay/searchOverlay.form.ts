import { FormSchema } from "@/shared/ui/Form";

import { SEARCH_FORM_MESSAGES as M } from "@/features/search/config";

export const advancedSearchForm: FormSchema = {
  title: M.TITLE,
  submitLabel: M.SUBMIT,
  showReset: true,

  fields: [
    {
      name: "query",
      label: M.QUERY_LABEL,
      type: "search",
      placeholder: M.QUERY_PLACEHOLDER,
      minLength: 2,
    },

    {
      name: "category",
      label: M.CATEGORY_LABEL,
      type: "select",
      options: [],
    },

    {
      name: "priceMin",
      label: M.PRICE_MIN_LABEL,
      type: "number",
      min: 0,
    },
    {
      name: "priceMax",
      label: M.PRICE_MAX_LABEL,
      type: "number",
      min: 0,
    },

    {
      name: "tags",
      label: M.TAGS_LABEL,
      type: "checkbox",
      options: [],
    },
  ],
};
