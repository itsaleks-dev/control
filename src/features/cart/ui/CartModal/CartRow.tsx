import { formatPrice } from "@/shared/lib/formatPrice";

import { CART_ROW_TEXT } from "@/features/cart/ui/text";
import {
  CartRow,
  CartRowImage,
  CartRowInfo,
  CartRowTitle,
  CartRowMeta,
  CartRowQty,
  CartRowPrice,
  QtyButton,
  RemoveButton,
} from "./CartModal.styled";

type CartRowItemProps = {
  item: any;
  product: any;
  volume: any;
  unitPrice: any;
  totalPrice: any;
  increase: (item: any) => void;
  decrease: (item: any) => void;
  remove: (item: any) => void;
};

export function CartRowItem({
  item,
  product,
  volume,
  unitPrice,
  totalPrice,
  increase,
  decrease,
  remove,
}: CartRowItemProps) {
  return (
    <CartRow key={`${item.productId}-${item.volumeValue}`}>
      <CartRowImage>
        {product?.image && <img src={product.image} alt={product.name} />}
      </CartRowImage>

      <CartRowInfo>
        <CartRowTitle>{product?.name}</CartRowTitle>
        <CartRowMeta>
          {volume
            ? `${volume.label ?? `${volume.value} ${CART_ROW_TEXT.UNIT_ML}`}${CART_ROW_TEXT.META_SEPARATOR}${formatPrice(unitPrice)}`
            : formatPrice(unitPrice)}
        </CartRowMeta>
      </CartRowInfo>

      <CartRowQty>
        <QtyButton onClick={() => decrease(item)}>–</QtyButton>
        <span>{item.qty}</span>
        <QtyButton onClick={() => increase(item)}>+</QtyButton>
      </CartRowQty>

      <CartRowPrice>{formatPrice(totalPrice)}</CartRowPrice>

      <RemoveButton onClick={() => remove(item)}>{CART_ROW_TEXT.REMOVE}</RemoveButton>
    </CartRow>
  );
}
