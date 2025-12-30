import { formatPrice } from "@/shared";

import {
  CartFooter,
  FooterLeft,
  FooterRight,
  SummaryRow,
  SummaryLabel,
  SummaryValue,
  CheckoutButton,
  ClearCartButton,
} from "./CartModal.styled";

import { CART_FOOTER_TEXT } from "@/features/cart/ui/text";

type CartFooterBlockProps = {
  totalPrice: number;
  clear: () => void;
  checkout: () => void;
};

export function CartFooterBlock({ totalPrice, clear, checkout }: CartFooterBlockProps) {
  return (
    <CartFooter>
      <FooterLeft>
        <ClearCartButton onClick={clear}>{CART_FOOTER_TEXT.CLEAR}</ClearCartButton>
      </FooterLeft>

      <FooterRight>
        <SummaryRow>
          <SummaryLabel>{CART_FOOTER_TEXT.TOTAL_LABEL}</SummaryLabel>
          <SummaryValue>{formatPrice(totalPrice)}</SummaryValue>
        </SummaryRow>

        <CheckoutButton onClick={checkout}>{CART_FOOTER_TEXT.CHECKOUT}</CheckoutButton>
      </FooterRight>
    </CartFooter>
  );
}
