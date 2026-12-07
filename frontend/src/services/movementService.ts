import { env } from "../config/env";
import { mockMovements, mockProducts } from "../data/mock/mockData";
import type { InventoryMovement, MovementType } from "../types/inventory";
import { http } from "./http";
import { localStorageService, nextId } from "./localStorageService";
import { productService } from "./productService";
import { variantService } from "./variantService";
import { reasonService } from "./reasonService";

const KEY = "ricardos_movements";
export const movementService = {
  async getAll(): Promise<InventoryMovement[]> {
    if (!env.useMocks) return http.get<InventoryMovement[]>("/api/movimientos");
    return localStorageService.load(KEY, mockMovements);
  },
  async create(input: { variantId: number; type: MovementType; reasonId: number; quantity: number; observation?: string; userId?: number; responsibleName?: string }): Promise<InventoryMovement> {
    if (!Number.isInteger(input.quantity) || (input.type === "Ajuste" ? input.quantity < 0 : input.quantity <= 0)) throw new Error(input.type === "Ajuste" ? "El stock final debe ser un entero igual o mayor que cero." : "La cantidad debe ser un entero mayor que cero.");
    const variants = await variantService.getAll();
    const variant = variants.find((v) => v.id === input.variantId);
    if (!variant) throw new Error("Selecciona una variante válida.");
    const reasons = await reasonService.getAll();
    const reason = reasons.find((r) => r.id === input.reasonId);
    if (!reason || reason.movementType !== input.type) throw new Error("El motivo no corresponde al tipo de movimiento.");
    const previousStock = variant.stock;
    const newStock = input.type === "Entrada" ? previousStock + input.quantity : input.type === "Salida" ? previousStock - input.quantity : input.quantity;
    if (newStock < 0) throw new Error("No hay stock suficiente para registrar esta salida.");
    await variantService.update(variant.id, { stock: newStock });
    const product = await productService.getById(variant.productId);
    if (product) await productService.update(product.id, { stock: Math.max(0, product.stock + (newStock - previousStock)) });
    const products = localStorageService.load("ricardos_products", mockProducts);
    const savedVariant = (await variantService.getAll()).find((v) => v.id === variant.id) ?? variant;
    const movement: InventoryMovement = {
      id: nextId(localStorageService.load(KEY, mockMovements)),
      number: `MOV-${String(Date.now()).slice(-8)}`,
      type: input.type, variantId: variant.id,
      productName: products.find((p) => p.id === variant.productId)?.name ?? variant.productName,
      variantDescription: `${variant.colorName} · ${variant.sizeName}`, sku: savedVariant.sku,
      reasonId: reason.id, reasonName: reason.name, userId: input.userId ?? 1,
      responsibleName: input.responsibleName ?? "Administrador", quantity: input.quantity,
      previousStock, newStock, observation: input.observation?.trim(), date: new Date().toISOString(), state: "REGISTRADO",
    };
    localStorageService.save(KEY, [...localStorageService.load(KEY, mockMovements), movement]);
    return movement;
  },
};
