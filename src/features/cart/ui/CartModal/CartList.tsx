import { CartRowItem } from "./CartRow";

import { CART_EMPTY_TEXT } from "@/features/cart/ui/text";

import { CartList, CartEmptyState } from "./CartModal.styled";

type CartListViewProps = {
  items: any[];
  increase: (item: any) => void;
  decrease: (item: any) => void;
  remove: (item: any) => void;
};

export function CartListView({ items, increase, decrease, remove }: CartListViewProps) {
  if (items.length === 0) {
    return <CartEmptyState>{CART_EMPTY_TEXT.MESSAGE}</CartEmptyState>;
  }

  return (
    <CartList>
      {items.map((row: any) => (
        <CartRowItem
          key={`${row.item.productId}-${row.item.volumeValue}`}
          {...row}
          increase={increase}
          decrease={decrease}
          remove={remove}
        />
      ))}
    </CartList>
  );
}
