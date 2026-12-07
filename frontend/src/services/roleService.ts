import { env } from "../config/env";
import { mockRoles } from "../data/mock/mockData";
import type { Role } from "../types/inventory";
import { http } from "./http";
import { localStorageService, nextId } from "./localStorageService";
const KEY = "ricardos_roles";
export const roleService = {
 async getAll(): Promise<Role[]> { if (!env.useMocks) return http.get<Role[]>("/api/roles"); return localStorageService.load(KEY,mockRoles); },
 async create(input: Omit<Role,"id">):Promise<Role> { const items=localStorageService.load(KEY,mockRoles); if(!input.name.trim()) throw new Error("El nombre del rol es obligatorio."); const item={...input,id:nextId(items)}; localStorageService.save(KEY,[...items,item]); return item; },
 async update(id:number, changes:Partial<Omit<Role,"id">>):Promise<Role> { const items=localStorageService.load(KEY,mockRoles); const current=items.find(i=>i.id===id); if(!current) throw new Error("Rol no encontrado."); const updated={...current,...changes}; if(!updated.name.trim()) throw new Error("El nombre del rol es obligatorio."); if(items.some(i=>i.id!==id&&i.name.toLowerCase()===updated.name.toLowerCase())) throw new Error("Ya existe un rol con ese nombre."); localStorageService.save(KEY,items.map(i=>i.id===id?updated:i)); return updated; },
 async remove(id:number):Promise<void> { localStorageService.save(KEY,localStorageService.load(KEY,mockRoles).filter(i=>i.id!==id)); }
};
