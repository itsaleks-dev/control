import type { ProductSort } from "@/features/products/domain/sort/sort.types";

import { SORT_TEXT } from "./SortSelect.text";

type Props = {
  value: ProductSort;
  onChange: (v: ProductSort) => void;
};

export function SortSelect({ value, onChange }: Props) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value as ProductSort)}>
      <option value="popular">{SORT_TEXT.POPULAR}</option>
      <option value="new">{SORT_TEXT.NEW}</option>
      <option value="price_asc">{SORT_TEXT.PRICE_ASC}</option>
      <option value="price_desc">{SORT_TEXT.PRICE_DESC}</option>
    </select>
  );
}
