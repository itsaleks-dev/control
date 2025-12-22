import type { RootState } from "@/app/store";

export const selectBurgerOpen = (state: RootState) => state.burgerUI.open;
