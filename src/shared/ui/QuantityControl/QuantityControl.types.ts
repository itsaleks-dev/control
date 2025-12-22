import type React from "react";

export type QuantityControlProps = {
  qty: number;
  qtyRef?: React.RefObject<HTMLSpanElement | null>;
  min?: number;
  max?: number;
  onDecrease: () => void;
  onIncrease: () => void;
};
