import type { AuthSession } from "../entities";

export interface IAuthRepository {
  login(email: string, password: string): Promise<AuthSession>;
  register(name: string, phone: string, email: string, password: string): Promise<AuthSession>;
  logout(): Promise<void>;
}
