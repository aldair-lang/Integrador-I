import { env } from "../config/env";
import { mockProducts } from "../data/mock/mockData";
import type { Product, ProductStatus } from "../types/inventory";
import { http } from "./http";
import { localStorageService, nextId } from "./localStorageService";

const KEY = "ricardos_products";
const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
const statusFor = (stock: number): ProductStatus => stock <= 0 ? "Agotado" : stock <= 10 ? "Stock bajo" : "Disponible";

export const productService = {
  async getAll(): Promise<Product[]> {
    if (!env.useMocks) return http.get<Product[]>("/api/productos");
    await delay(80);
    return localStorageService.load(KEY, mockProducts).map((p) => ({ ...p, status: statusFor(p.stock) }));
  },
  async getById(id: number): Promise<Product | undefined> {
    if (!env.useMocks) return http.get<Product>(`/api/productos/${id}`);
    return (await this.getAll()).find((product) => product.id === id);
  },
  async create(input: Omit<Product, "id" | "status" | "state" | "stock" | "variantCount"> & Partial<Pick<Product, "state" | "stock" | "variantCount">>): Promise<Product> {
    if (!env.useMocks) return http.post<Product>("/api/productos", { ...input, stock: input.stock ?? 0, variantCount: input.variantCount ?? 0, state: input.state ?? "ACTIVO" });
    const products = localStorageService.load(KEY, mockProducts);
    const product: Product = { ...input, id: nextId(products), stock: input.stock ?? 0, variantCount: input.variantCount ?? 0, state: input.state ?? "ACTIVO", status: statusFor(input.stock ?? 0) };
    if (!product.name.trim() || !product.sku.trim() || product.price < 0) throw new Error("Completa los campos obligatorios y utiliza un precio válido.");
    if (products.some((p) => p.sku.toLowerCase() === product.sku.toLowerCase())) throw new Error("Ya existe un producto con ese SKU.");
    localStorageService.save(KEY, [...products, product]);
    return product;
  },
  async update(id: number, changes: Partial<Omit<Product, "id">>): Promise<Product> {
    if (!env.useMocks) {
      const current = await http.get<Product>(`/api/productos/${id}`);
      return http.put<Product>(`/api/productos/${id}`, { ...current, ...changes, id: undefined, status: undefined });
    }
    const products = localStorageService.load(KEY, mockProducts);
    const current = products.find((p) => p.id === id);
    if (!current) throw new Error("No se encontró el producto.");
    const updated = { ...current, ...changes, id, status: statusFor(changes.stock ?? current.stock) };
    if (!updated.name.trim() || !updated.sku.trim() || !Number.isFinite(updated.price) || updated.price < 0 || updated.stock < 0) throw new Error("Verifica nombre, SKU, precio y stock.");
    if (products.some((p) => p.id !== id && p.sku.toLowerCase() === updated.sku.toLowerCase())) throw new Error("Ya existe un producto con ese SKU.");
    localStorageService.save(KEY, products.map((p) => p.id === id ? updated : p));
    return updated;
  },
  async remove(id: number): Promise<void> {
    if (!env.useMocks) { await http.delete<void>(`/api/productos/${id}`); return; }
    const products = localStorageService.load(KEY, mockProducts);
    localStorageService.save(KEY, products.filter((p) => p.id !== id));
  },
};
