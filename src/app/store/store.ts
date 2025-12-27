import { configureStore } from "@reduxjs/toolkit";
import { rootReducer } from "./rootReducer";
import { reduxErrorMiddleware } from "@/shared/lib/logger/redux-error.middleware";

export const store = configureStore({
  reducer: rootReducer,
  devTools: import.meta.env.DEV,

  middleware: (getDefault) =>
    getDefault({
      serializableCheck: false,
    }).concat(reduxErrorMiddleware), // ← БЕЗ ()
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
