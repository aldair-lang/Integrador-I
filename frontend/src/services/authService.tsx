import { env } from "../config/env";
import { mockLoginResponse } from "../data/mock/auth.mock";

import type {
  LoginRequest,
  LoginResponse,
} from "../types/auth";

import { http } from "./http";

const delay = (ms: number) =>
  new Promise((resolve) =>
    setTimeout(resolve, ms),
  );

export const authService = {
  async login(
    credentials: LoginRequest,
  ): Promise<LoginResponse> {
    if (env.useMocks) {
      await delay(500);

      const validEmail =
        credentials.email ===
        "carlos.mendoza@ricardos.pe";

      const validPassword =
        credentials.password ===
        "123456";

      if (!validEmail || !validPassword) {
        throw new Error(
          "Correo o contraseña incorrectos.",
        );
      }

      return structuredClone(
        mockLoginResponse,
      );
    }

    return http.post<LoginResponse>(
      "/api/auth/login",
      credentials,
    );
  },

  logout(): void {
    localStorage.removeItem(
      "ricardos_token",
    );

    localStorage.removeItem(
      "ricardos_user",
    );
  },
};