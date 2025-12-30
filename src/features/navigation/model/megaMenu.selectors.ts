import type { RootState } from "@/app";

export const selectMegaMenu = (s: RootState) => s.megaMenu.active;
