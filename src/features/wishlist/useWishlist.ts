import { useCallback } from "react";

import { useAppDispatch, useAppSelector } from "@/app/store/hooks";

import { selectIsAuthenticated, selectWishlist } from "@/features/auth/model";
import { toggleWishlist } from "@/features/auth/model";
import { openLogin } from "@/features/auth/model";

export function useWishlist() {
  const dispatch = useAppDispatch();

  const isAuth = useAppSelector(selectIsAuthenticated);
  const wishlist = useAppSelector(selectWishlist);

  const toggle = useCallback(
    (productId: string) => {
      if (!isAuth) {
        dispatch(openLogin());
        return;
      }

      dispatch(toggleWishlist(productId));
    },
    [dispatch, isAuth],
  );

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  return {
    wishlist,
    toggle,
    isInWishlist,
  };
}
