export type EntityState = "ACTIVO" | "INACTIVO";

export type ProductStatus =
  | "Disponible"
  | "Stock bajo"
  | "Agotado";

export interface Product {
  id: number;
  sku: string;
  name: string;
  description: string;

  categoryId: number;
  categoryName: string;

  modelId: number;
  modelName: string;

  materialId: number;
  materialName: string;

  genderId: number;
  genderName: string;

  price: number;

  stock: number;
  variantCount: number;

  status: ProductStatus;
  state: EntityState;
}

export interface Variant {
  id: number;

  productId: number;
  productName: string;

  sku: string;

  colorId: number;
  colorName: string;

  sizeId: number;
  sizeName: string;

  stock: number;
  minimumStock: number;

  state: EntityState;
}

export type MovementType =
  | "Entrada"
  | "Salida"
  | "Ajuste";

export interface InventoryMovement {
  id: number;
  number: string;

  type: MovementType;

  variantId: number;
  productName: string;
  variantDescription: string;
  sku: string;

  reasonId: number;
  reasonName: string;

  userId: number;
  responsibleName: string;

  quantity: number;

  previousStock: number;
  newStock: number;

  observation?: string;

  date: string;

  state: "REGISTRADO" | "ANULADO";
}

export type CatalogType =
  | "categories"
  | "models"
  | "materials"
  | "genders"
  | "colors"
  | "sizes";

export interface CatalogItem {
  id: number;
  name: string;
  description?: string;
  state: EntityState;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;

  roleId: number;
  roleName: string;

  state: EntityState;
}

export interface Role {
  id: number;
  name: string;
  description: string;

  userCount: number;
  permissionCount: number;

  state: EntityState;
}

export interface Reason {
  id: number;
  name: string;
  description: string;

  movementType:
    | "Entrada"
    | "Salida"
    | "Ajuste";

  state: EntityState;
}