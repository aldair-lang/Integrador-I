import { env } from "../config/env";
import { mockReasons } from "../data/mock/mockData";
import type { Reason } from "../types/inventory";
import { http } from "./http";
import { localStorageService, nextId } from "./localStorageService";
const KEY = "ricardos_reasons";
export const reasonService = {
 async getAll(): Promise<Reason[]> { if (!env.useMocks) return http.get<Reason[]>("/api/motivos"); return localStorageService.load(KEY,mockReasons); },
 async create(input: Omit<Reason,"id">): Promise<Reason> { const items = localStorageService.load(KEY,mockReasons); if (!input.name.trim()) throw new Error("El nombre es obligatorio."); if (items.some(i => i.name.toLowerCase() === input.name.toLowerCase())) throw new Error("Ese motivo ya existe."); const item = {...input,id:nextId(items)}; localStorageService.save(KEY,[...items,item]); return item; },
 async update(id:number, changes:Partial<Omit<Reason,"id">>):Promise<Reason> { const items=localStorageService.load(KEY,mockReasons); const current=items.find(i=>i.id===id); if(!current) throw new Error("Motivo no encontrado."); const updated={...current,...changes}; if(!updated.name.trim()) throw new Error("El nombre del motivo es obligatorio."); if(items.some(i=>i.id!==id&&i.name.toLowerCase()===updated.name.toLowerCase())) throw new Error("Ese motivo ya existe."); localStorageService.save(KEY,items.map(i=>i.id===id?updated:i)); return updated; },
 async remove(id:number):Promise<void> { localStorageService.save(KEY,localStorageService.load(KEY,mockReasons).filter(i=>i.id!==id)); }
};
