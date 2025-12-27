const TOKEN_KEY = "newsha_access_token";

export const tokenStorage = {
  get() {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  },

  set(token: string) {
    try {
      localStorage.setItem(TOKEN_KEY, token);
    } catch {}
  },

  clear() {
    try {
      localStorage.removeItem(TOKEN_KEY);
    } catch {}
  },
};
