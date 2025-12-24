import { createSlice } from "@reduxjs/toolkit";

export type AuthModalMode = "login" | "register" | null;

interface AuthUIState {
  modal: AuthModalMode;
}

const initialState: AuthUIState = {
  modal: null,
};

const authUISlice = createSlice({
  name: "authUI",
  initialState,
  reducers: {
    openAuthModal(state, action: { payload: AuthModalMode }) {
      state.modal = action.payload;
    },

    openLogin(state) {
      state.modal = "login";
    },

    openRegister(state) {
      state.modal = "register";
    },

    closeAuthModal(state) {
      state.modal = null;
    },
  },
});

export const { openAuthModal, openLogin, openRegister, closeAuthModal } = authUISlice.actions;
export const authUIReducer = authUISlice.reducer;
