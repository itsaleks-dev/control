import { useEffect, useRef, useState, MouseEvent, useCallback } from "react";

import { useAppDispatch } from "@/app/store/hooks";
import { addToCart } from "@/features/cart/model";
import { useToast } from "@/features/toast";

import { animateFlyToCart } from "@/shared";

import type { ProductPreview } from "@/entities";

const TOAST_ADDED_TO_CART = "Додано до кошика";

export function useProductCard(product: ProductPreview) {
  const dispatch = useAppDispatch();
  const toast = useToast();

  const imgRef = useRef<HTMLImageElement | null>(null);
  const qtyRef = useRef<HTMLSpanElement | null>(null);

  const volumes = product.volumes ?? [];

  const [selected, setSelected] = useState<number | null>(null);
  const [qty, setQty] = useState(1);
  const [currentImage, setCurrentImage] = useState(product.image);

  useEffect(() => {
    const volume = volumes.find((v) => v.value === selected);
    setCurrentImage(volume?.image || product.image);
  }, [selected, volumes, product.image]);

  useEffect(() => {
    if (!volumes.length) {
      setSelected(null);
      setQty(1);
      return;
    }

    const maxPriceVolume = volumes.reduce((max, v) => (v.price > max.price ? v : max));

    setSelected(maxPriceVolume.value);
    setQty(1);
  }, [volumes]);

  const selectedVolume = volumes.find((v) => v.value === selected);

  const unitPrice = selectedVolume?.price ?? product.price ?? 0;
  const totalPrice = unitPrice * qty;
  const canBuy = selectedVolume?.inStock !== false;

  const handleBuy = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      if (!selected || !canBuy) return;

      animateFlyToCart(imgRef.current);

      dispatch(
        addToCart({
          productId: product.id,
          volumeValue: selected,
          qty,
        }),
      );

      toast.success(TOAST_ADDED_TO_CART);
    },
    [dispatch, product.id, selected, qty, canBuy, toast],
  );

  useEffect(() => {
    if (!qtyRef.current) return;

    qtyRef.current.classList.remove("bump");
    void qtyRef.current.offsetWidth;
    qtyRef.current.classList.add("bump");
  }, [qty]);

  return {
    imgRef,
    qtyRef,

    selected,
    qty,
    currentImage,
    totalPrice,
    canBuy,

    productRating: product.rating ?? 0,
    productReviewsCount: product.reviewsCount ?? 0,

    handleSelectVolume: (value: number) => {
      setSelected(value);
      setQty(1);
    },

    handleDecrease: () => setQty((q) => Math.max(1, q - 1)),
    handleIncrease: () => setQty((q) => q + 1),

    handleBuy,
  };
}
