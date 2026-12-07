import { env } from "../config/env";
import { mockCategories, mockColors, mockGenders, mockMaterials, mockModels, mockSizes } from "../data/mock/mockData";
import type { CatalogItem, CatalogType } from "../types/inventory";
import { http } from "./http";
import { localStorageService, nextId } from "./localStorageService";
const mockCatalogs: Record<CatalogType, CatalogItem[]> = { categories: mockCategories, models: mockModels, materials: mockMaterials, genders: mockGenders, colors: mockColors, sizes: mockSizes };
const endpoints: Record<CatalogType, string> = { categories: "/api/categorias", models: "/api/modelos", materials: "/api/materiales", genders: "/api/generos", colors: "/api/colores", sizes: "/api/tallas" };
const key = (type: CatalogType) => `ricardos_catalog_${type}`;
export const catalogService = {
 async getAll(type: CatalogType): Promise<CatalogItem[]> { if (!env.useMocks) return http.get<CatalogItem[]>(endpoints[type]); return localStorageService.load(key(type), mockCatalogs[type]); },
 async create(type: CatalogType, input: Omit<CatalogItem,"id">): Promise<CatalogItem> { const items = localStorageService.load(key(type), mockCatalogs[type]); if (!input.name.trim()) throw new Error("El nombre es obligatorio."); if (items.some(i => i.name.toLowerCase() === input.name.trim().toLowerCase())) throw new Error("Ya existe un elemento con ese nombre."); const item = { ...input, name: input.name.trim(), id: nextId(items) }; localStorageService.save(key(type), [...items,item]); return item; },
 async update(type: CatalogType, id: number, changes: Partial<Omit<CatalogItem,"id">>): Promise<CatalogItem> { const items = localStorageService.load(key(type), mockCatalogs[type]); if (items.some(i => i.id !== id && i.name.toLowerCase() === changes.name?.trim().toLowerCase())) throw new Error("Ya existe un elemento con ese nombre."); const current = items.find(i => i.id === id); if (!current) throw new Error("Elemento no encontrado."); const updated = { ...current, ...changes, name: changes.name?.trim() ?? current.name }; localStorageService.save(key(type), items.map(i => i.id === id ? updated : i)); return updated; },
 async remove(type: CatalogType, id: number): Promise<void> { localStorageService.save(key(type), localStorageService.load(key(type), mockCatalogs[type]).filter(i => i.id !== id)); }
};
