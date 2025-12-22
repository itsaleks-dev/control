import type { LoginDTO } from "../login.dto";
import type { RegisterDTO } from "../register.dto";

import { AUTH_STORAGE_KEY } from "@/features/auth/config";

import type { AuthSession, IAuthRepository } from "@/features/auth/domain";

export class AuthService {
  constructor(
    private readonly repository: IAuthRepository,
    private readonly storageKey: string = AUTH_STORAGE_KEY,
  ) {}

  private saveSession(session: AuthSession) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(session));
    } catch {}
  }

  private clearSession() {
    try {
      localStorage.removeItem(this.storageKey);
    } catch {}
  }

  private loadSession(): AuthSession | null {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return null;

      const parsed = JSON.parse(raw) as AuthSession;
      if (!parsed?.user || !parsed?.token) return null;

      return parsed;
    } catch {
      return null;
    }
  }

  async login(dto: LoginDTO): Promise<AuthSession> {
    const session = await this.repository.login(dto.email, dto.password);
    this.saveSession(session);
    return session;
  }

  async register(dto: RegisterDTO): Promise<AuthSession> {
    const session = await this.repository.register(dto.name, dto.phone, dto.email, dto.password);
    this.saveSession(session);
    return session;
  }

  async logout(): Promise<void> {
    await this.repository.logout();
    this.clearSession();
  }

  restoreSession(): AuthSession | null {
    return this.loadSession();
  }
}
