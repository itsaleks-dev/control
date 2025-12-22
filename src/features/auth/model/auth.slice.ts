import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { User } from "@/entities/user";

import type { AuthSession } from "@/features/auth/domain/entities/authSession.entity";
import { AUTH_STORAGE_KEY } from "@/features/auth/config";
import { restoreSession, login, register, logout } from "./auth.thunks";
import { AUTH_MESSAGES } from "@/features/auth/config";

export type AuthStatus = "idle" | "loading" | "succeeded" | "failed";

export interface AuthState {
  user: User | null;
  token: string | null;
  status: AuthStatus;
  error: string | null;
  sessionLoaded: boolean;
}

const initialState: AuthState = {
  user: null,
  token: null,
  status: "idle",
  error: null,
  sessionLoaded: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuth(state, action: PayloadAction<AuthSession | null>) {
      if (!action.payload) {
        state.user = null;
        state.token = null;
        try {
          localStorage.removeItem(AUTH_STORAGE_KEY);
        } catch {}
        return;
      }

      state.user = action.payload.user;
      state.token = action.payload.token;

      try {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(action.payload));
      } catch {}
    },

    toggleWishlist(state, action: PayloadAction<string>) {
      if (!state.user) return;

      const id = action.payload;
      const current = state.user.wishlist ?? [];

      state.user.wishlist = current.includes(id)
        ? current.filter((p) => p !== id)
        : [...current, id];

      try {
        localStorage.setItem(
          AUTH_STORAGE_KEY,
          JSON.stringify({ user: state.user, token: state.token }),
        );
      } catch {}
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(restoreSession.fulfilled, (state, action) => {
        if (action.payload) {
          state.user = action.payload.user;
          state.token = action.payload.token;
        }
        state.sessionLoaded = true;
      })
      .addCase(restoreSession.rejected, (state) => {
        state.sessionLoaded = true;
      })
      .addCase(login.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(login.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          (action.payload as string) ?? action.error.message ?? AUTH_MESSAGES.LOGIN_ERROR;
      })
      .addCase(register.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(register.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          (action.payload as string) ?? action.error.message ?? AUTH_MESSAGES.REGISTER_ERROR;
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.status = "idle";
        state.error = null;
      });
  },
});

export const { setAuth, toggleWishlist } = authSlice.actions;
export const authReducer = authSlice.reducer;
