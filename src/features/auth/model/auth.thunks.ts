import { createAsyncThunk } from "@reduxjs/toolkit";

import { appServices } from "@/app/services/app.service";

import type { LoginDTO } from "@/features/auth/application";
import type { RegisterDTO } from "@/features/auth/application";
import type { AuthSession } from "../domain/entities/authSession.entity";

import { AUTH_MESSAGES } from "../config";

export const restoreSession = createAsyncThunk<AuthSession | null>("auth/restoreSession", () =>
  appServices.auth.restoreSession(),
);

export const login = createAsyncThunk<AuthSession, LoginDTO, { rejectValue: string }>(
  "auth/login",
  async (payload, { rejectWithValue }) => {
    try {
      return await appServices.auth.login(payload);
    } catch (e) {
      return rejectWithValue(e instanceof Error ? e.message : AUTH_MESSAGES.LOGIN_ERROR);
    }
  },
);

export const register = createAsyncThunk<AuthSession, RegisterDTO, { rejectValue: string }>(
  "auth/register",
  async (payload, { rejectWithValue }) => {
    try {
      return await appServices.auth.register(payload);
    } catch (e) {
      return rejectWithValue(e instanceof Error ? e.message : AUTH_MESSAGES.REGISTER_ERROR);
    }
  },
);

export const logout = createAsyncThunk("auth/logout", () => appServices.auth.logout());
