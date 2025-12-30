import type { LoginDTO, RegisterDTO } from "@/features/auth/application/dto";
import { AUTH_STORAGE_KEY } from "@/features/auth/config";
import type { AuthSession, IAuthRepository } from "@/features/auth/domain";

import { USER_ROLES } from "@/entities";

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

  async restoreSession(): Promise<AuthSession | null> {
    const session = await this.repository.restoreSession();

    if (!session) return null;

    if (!Object.values(USER_ROLES).includes(session.user.role)) {
      return null;
    }

    this.saveSession(session);
    return session;
  }

  async logout(): Promise<void> {
    await this.repository.logout();
    this.clearSession();
  }
}
