import type { QuantityControlProps } from "./QuantityControl.types";

import { QuantityWrapper, QtyControlButton, QtyValue } from "./QuantityControl.styled";

export function QuantityControl({
  qty,
  qtyRef,
  min = 1,
  max,
  onDecrease,
  onIncrease,
}: QuantityControlProps) {
  return (
    <QuantityWrapper>
      <QtyControlButton onClick={onDecrease} disabled={qty <= min}>
        −
      </QtyControlButton>

      <QtyValue ref={qtyRef}>{qty}</QtyValue>

      <QtyControlButton onClick={onIncrease} disabled={max !== undefined && qty >= max}>
        +
      </QtyControlButton>
    </QuantityWrapper>
  );
}
