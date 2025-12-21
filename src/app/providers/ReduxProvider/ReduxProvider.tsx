import { Provider } from "react-redux";
import type { ReactNode } from "react";

import { store } from "@/app/store";

interface Props {
  children: ReactNode;
}

export function ReduxProvider({ children }: Props) {
  return <Provider store={store}>{children}</Provider>;
}
