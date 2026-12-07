import { env } from "../config/env";
import { mockVariants } from "../data/mock/mockData";
import type { Variant } from "../types/inventory";
import { http } from "./http";
import { localStorageService, nextId } from "./localStorageService";
const KEY = "ricardos_variants";
export const variantService = {
 async getAll(): Promise<Variant[]> { if (!env.useMocks) return http.get<Variant[]>("/api/variantes"); return localStorageService.load(KEY, mockVariants); },
 async getByProduct(productId: number): Promise<Variant[]> { if (!env.useMocks) return http.get<Variant[]>(`/api/variantes?productoId=${productId}`); return (await this.getAll()).filter(v => v.productId === productId); },
 async create(input: Omit<Variant,"id">): Promise<Variant> { const items = localStorageService.load(KEY,mockVariants); if (!input.sku.trim()) throw new Error("El SKU es obligatorio."); if (items.some(v => v.sku.toLowerCase() === input.sku.toLowerCase())) throw new Error("Ya existe una variante con ese SKU."); if (input.stock < 0 || input.minimumStock < 0) throw new Error("El stock no puede ser negativo."); const item = { ...input, id: nextId(items) }; localStorageService.save(KEY,[...items,item]); return item; },
 async update(id: number, changes: Partial<Omit<Variant,"id">>): Promise<Variant> { const items = localStorageService.load(KEY,mockVariants); const current = items.find(v => v.id === id); if (!current) throw new Error("Variante no encontrada."); const updated = { ...current,...changes }; if (!updated.sku.trim() || updated.stock < 0 || updated.minimumStock < 0) throw new Error("Verifica SKU y cantidades."); if (items.some(v => v.id !== id && v.sku.toLowerCase() === updated.sku.toLowerCase())) throw new Error("Ya existe una variante con ese SKU."); localStorageService.save(KEY,items.map(v => v.id === id ? updated : v)); return updated; },
 async remove(id: number): Promise<void> { localStorageService.save(KEY,localStorageService.load(KEY,mockVariants).filter(v => v.id !== id)); }
};
