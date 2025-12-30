import { MouseEvent } from "react";

import { CartHeader } from "./CartHeader";
import { CartListView } from "./CartList";
import { CartFooterBlock } from "./CartFooter";

import { useCartModalController } from "@/features/cart/hooks";

import { CartOverlay, CartPanel, CartBody } from "./CartModal.styled";

export function CartModal() {
  const { open, items, totalQty, totalPrice, increase, decrease, remove, clear, close, checkout } =
    useCartModalController();

  if (!open) return null;

  const stop = (e: MouseEvent) => e.stopPropagation();

  return (
    <>
      <CartOverlay onClick={close} />

      <CartPanel onClick={stop}>
        <CartHeader totalQty={totalQty} hasItems={items.length > 0} onClose={close} />

        <CartBody>
          <CartListView items={items} increase={increase} decrease={decrease} remove={remove} />
        </CartBody>

        {items.length > 0 && (
          <CartFooterBlock totalPrice={totalPrice} clear={clear} checkout={checkout} />
        )}
      </CartPanel>
    </>
  );
}
