export type SoftOptionVisual = {
  icon?: string;
  color?: string;
  badge?: string | number;
};

export type SoftOptionValue = string | number | boolean;

export type SoftOption = {
  value: SoftOptionValue;
  label: string;
  disabled?: boolean;
  selected?: boolean;
  group?: string;
  meta?: Record<string, unknown>;
  visual?: SoftOptionVisual;
};

export type SortOption = SoftOption & {
  direction?: "asc" | "desc";
};

export type SoftOptionList = SoftOption[];
