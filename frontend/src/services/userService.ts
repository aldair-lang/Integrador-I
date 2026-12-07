import { env } from "../config/env";
import { mockUsers } from "../data/mock/mockData";
import type { User } from "../types/inventory";
import { http } from "./http";
import { localStorageService, nextId } from "./localStorageService";
const KEY = "ricardos_users";
export const userService = {
  async getAll(): Promise<User[]> {
    if (!env.useMocks) return http.get<User[]>("/api/usuarios");
    return localStorageService.load(KEY, mockUsers);
  },
  async create(input: Omit<User, "id">): Promise<User> {
    const users = localStorageService.load(KEY, mockUsers);
    if (!input.name.trim() || !input.email.trim()) throw new Error("Nombre y correo son obligatorios.");
    if (users.some((u) => u.email.toLowerCase() === input.email.toLowerCase())) throw new Error("Ya existe un usuario con ese correo.");
    const user = { ...input, id: nextId(users) };
    localStorageService.save(KEY, [...users, user]); return user;
  },
  async update(id: number, changes: Partial<Omit<User, "id">>): Promise<User> {
    const users = localStorageService.load(KEY, mockUsers);
    if (users.some((u) => u.id !== id && u.email.toLowerCase() === changes.email?.toLowerCase())) throw new Error("Ya existe un usuario con ese correo.");
    const current = users.find((u) => u.id === id); if (!current) throw new Error("Usuario no encontrado.");
    const updated = { ...current, ...changes }; if (!updated.name.trim() || !updated.email.trim()) throw new Error("Nombre y correo son obligatorios."); localStorageService.save(KEY, users.map((u) => u.id === id ? updated : u)); return updated;
  },
  async remove(id: number): Promise<void> { localStorageService.save(KEY, localStorageService.load(KEY, mockUsers).filter((u) => u.id !== id)); },
};
