import { getUsersApi } from "@/shared/api";

import type { IAuthRepository } from "@/features/auth/domain";
import type { AuthSession } from "@/features/auth/domain";

const AUTH_RULES = {
  MIN_PASSWORD_LENGTH: 6,
} as const;

const AUTH_MESSAGES = {
  PASSWORD_TOO_SHORT: "Пароль має містити мінімум 6 символів",
} as const;

export class FakeAuthRepository implements IAuthRepository {
  private api = getUsersApi();

  async login(email: string, password: string): Promise<AuthSession> {
    if (!password || password.length < AUTH_RULES.MIN_PASSWORD_LENGTH) {
      throw new Error(AUTH_MESSAGES.PASSWORD_TOO_SHORT);
    }

    const user = await this.api.loginByEmail(email);
    const token = `fake-${user.id}-${Date.now()}`;

    return {
      user: {
        ...user,
        wishlist: user.wishlist ?? [],
      },
      token,
    };
  }

  async register(
    name: string,
    _phone: string,
    email: string,
    password: string,
  ): Promise<AuthSession> {
    if (!password || password.length < AUTH_RULES.MIN_PASSWORD_LENGTH) {
      throw new Error(AUTH_MESSAGES.PASSWORD_TOO_SHORT);
    }

    const user = await this.api.publicRegister(name, email, password);
    const token = `fake-${user.id}-${Date.now()}`;

    return { user, token };
  }

  async logout(): Promise<void> {
    await this.api.logout();
  }
}
