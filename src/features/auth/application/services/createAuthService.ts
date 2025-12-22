import { AuthService } from "@/features/auth/application";
import { FakeAuthRepository } from "@/features/auth/infrastructure";

export function createAuthService() {
  const repository = new FakeAuthRepository();
  return new AuthService(repository);
}
