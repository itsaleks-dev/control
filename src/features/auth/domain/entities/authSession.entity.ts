import type { User } from "@/entities";

export interface AuthSession {
  user: User;
  token: string;
}
