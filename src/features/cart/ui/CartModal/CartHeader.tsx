import { CartHeaderRow, CartTitle, CartSubtitle, CloseButton } from "./CartModal.styled";

import { CART_TEXT } from "@/features/cart/ui/text";

type CartHeaderProps = {
  totalQty: number;
  hasItems: boolean;
  onClose: () => void;
};

export function CartHeader({ totalQty, hasItems, onClose }: CartHeaderProps) {
  return (
    <CartHeaderRow>
      <div>
        <CartTitle>{CART_TEXT.TITLE}</CartTitle>

        {hasItems && (
          <CartSubtitle>
            {totalQty} {totalQty === 1 ? CART_TEXT.ITEM_FORMS.ONE : CART_TEXT.ITEM_FORMS.MANY}
          </CartSubtitle>
        )}
      </div>

      <CloseButton onClick={onClose}>✕</CloseButton>
    </CartHeaderRow>
  );
}
