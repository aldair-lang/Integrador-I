import type {
  AuthUser,
  LoginResponse,
} from "../../types/auth";

export const mockAuthUser: AuthUser = {
  id: 1,
  name: "Carlos Mendoza",
  email: "carlos.mendoza@ricardos.pe",
  roleId: 1,
  roleName: "Administrador",
};

export const mockLoginResponse: LoginResponse = {
  token: "mock-jwt-token-ricardos",
  user: mockAuthUser,
};