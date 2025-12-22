import type { IAuthRepository } from "@/features/auth/domain";
import type { AuthSession } from "@/features/auth/domain/entities/authSession.entity";

import { USER_ROLES, type User } from "@/entities/user";

export class RealAuthRepository implements IAuthRepository {
  async login(email: string, _password: string): Promise<AuthSession> {
    console.warn("[RealAuthRepository] login() — stub implementation");

    const user: User = {
      id: "stub-1",
      name: "Demo User",
      email,
      role: USER_ROLES.USER,
      cart: [],
      wishlist: [],
    };

    return {
      user,
      token: "stub-real-token",
    };
  }

  async register(
    name: string,
    _phone: string,
    email: string,
    _password: string,
  ): Promise<AuthSession> {
    console.warn("[RealAuthRepository] register() — stub implementation");

    const user: User = {
      id: "stub-registered",
      name,
      email,
      role: USER_ROLES.USER,
      cart: [],
      wishlist: [],
    };

    return {
      user,
      token: "stub-real-token",
    };
  }

  async logout(): Promise<void> {
    console.warn("[RealAuthRepository] logout() — stub implementation");
  }
}
