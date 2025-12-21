import { configureStore } from "@reduxjs/toolkit";

export const store = configureStore({
  reducer: {
    // none
  },
  devTools: import.meta.env.DEV,
});
