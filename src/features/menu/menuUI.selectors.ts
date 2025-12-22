import type { RootState } from "@/app/store";
import type { MegaMenuType } from "./menuUI.slice";

const selectMenuUIState = (state: RootState) => state.menuUI;

export const selectMegaMenu = (state: RootState): MegaMenuType => selectMenuUIState(state).megaMenu;
