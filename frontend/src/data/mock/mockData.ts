import type {
  CatalogItem,
  InventoryMovement,
  Product,
  Reason,
  Role,
  User,
  Variant,
} from "../../types/inventory";

export const mockProducts: Product[] = [
  {
    id: 1,
    sku: "RIC-POL-001",
    name: "Polo Classic",
    description:
      "Polo de algodón de corte clásico para uso diario.",

    categoryId: 1,
    categoryName: "Polos",

    modelId: 1,
    modelName: "Classic",

    materialId: 1,
    materialName: "Algodón",

    genderId: 1,
    genderName: "Hombre",

    price: 59.9,

    stock: 84,
    variantCount: 12,

    status: "Disponible",
    state: "ACTIVO",
  },

  {
    id: 2,
    sku: "RIC-CAM-014",
    name: "Camisa Oxford",
    description:
      "Camisa formal confeccionada en tejido Oxford.",

    categoryId: 2,
    categoryName: "Camisas",

    modelId: 4,
    modelName: "Executive",

    materialId: 1,
    materialName: "Algodón",

    genderId: 1,
    genderName: "Hombre",

    price: 109.9,

    stock: 9,
    variantCount: 8,

    status: "Stock bajo",
    state: "ACTIVO",
  },

  {
    id: 3,
    sku: "RIC-PAN-008",
    name: "Pantalón Chino",
    description:
      "Pantalón versátil de gabardina con corte regular.",

    categoryId: 3,
    categoryName: "Pantalones",

    modelId: 1,
    modelName: "Classic",

    materialId: 4,
    materialName: "Gabardina",

    genderId: 1,
    genderName: "Hombre",

    price: 129.9,

    stock: 42,
    variantCount: 18,

    status: "Disponible",
    state: "ACTIVO",
  },

  {
    id: 4,
    sku: "RIC-CAS-021",
    name: "Casaca Urban",
    description:
      "Casaca ligera de estilo urbano.",

    categoryId: 4,
    categoryName: "Casacas",

    modelId: 3,
    modelName: "Urban",

    materialId: 5,
    materialName: "Poliéster",

    genderId: 3,
    genderName: "Unisex",

    price: 179.9,

    stock: 0,
    variantCount: 6,

    status: "Agotado",
    state: "ACTIVO",
  },

  {
    id: 5,
    sku: "RIC-POL-006",
    name: "Polo Piqué",
    description:
      "Polo de tejido piqué con cuello camisero.",

    categoryId: 1,
    categoryName: "Polos",

    modelId: 1,
    modelName: "Classic",

    materialId: 1,
    materialName: "Algodón",

    genderId: 1,
    genderName: "Hombre",

    price: 79.9,

    stock: 57,
    variantCount: 10,

    status: "Disponible",
    state: "ACTIVO",
  },
];

export const mockVariants: Variant[] = [
  {
    id: 1,

    productId: 1,
    productName: "Polo Classic",

    sku: "RIC-POL-001-AZ-S",

    colorId: 1,
    colorName: "Azul marino",

    sizeId: 1,
    sizeName: "S",

    stock: 15,
    minimumStock: 3,

    state: "ACTIVO",
  },

  {
    id: 2,

    productId: 1,
    productName: "Polo Classic",

    sku: "RIC-POL-001-AZ-M",

    colorId: 1,
    colorName: "Azul marino",

    sizeId: 2,
    sizeName: "M",

    stock: 20,
    minimumStock: 3,

    state: "ACTIVO",
  },

  {
    id: 3,

    productId: 2,
    productName: "Camisa Oxford",

    sku: "RIC-CAM-014-BL-M",

    colorId: 2,
    colorName: "Blanco",

    sizeId: 2,
    sizeName: "M",

    stock: 2,
    minimumStock: 3,

    state: "ACTIVO",
  },

  {
    id: 4,

    productId: 4,
    productName: "Casaca Urban",

    sku: "RIC-CAS-021-NE-L",

    colorId: 3,
    colorName: "Negro",

    sizeId: 3,
    sizeName: "L",

    stock: 0,
    minimumStock: 2,

    state: "ACTIVO",
  },
];

export const mockMovements: InventoryMovement[] = [
  {
    id: 1,
    number: "ENT-00001",

    type: "Entrada",

    variantId: 1,
    productName: "Polo Classic",
    variantDescription: "Azul marino · S",
    sku: "RIC-POL-001-AZ-S",

    reasonId: 2,
    reasonName: "Ingreso por producción",

    userId: 1,
    responsibleName: "Carlos Mendoza",

    quantity: 4,

    previousStock: 11,
    newStock: 15,

    observation:
      "Ingreso de prendas terminadas provenientes de producción.",

    date: "2026-10-07T06:27:00",

    state: "REGISTRADO",
  },

  {
    id: 2,
    number: "SAL-00001",

    type: "Salida",

    variantId: 3,
    productName: "Camisa Oxford",
    variantDescription: "Blanco · M",
    sku: "RIC-CAM-014-BL-M",

    reasonId: 4,
    reasonName: "Venta",

    userId: 1,
    responsibleName: "Carlos Mendoza",

    quantity: 3,

    previousStock: 5,
    newStock: 2,

    observation:
      "Salida de mercadería por venta.",

    date: "2026-10-06T16:10:00",

    state: "REGISTRADO",
  },

  {
    id: 3,
    number: "AJU-00001",

    type: "Ajuste",

    variantId: 2,
    productName: "Polo Classic",
    variantDescription: "Azul marino · M",
    sku: "RIC-POL-001-AZ-M",

    reasonId: 9,
    reasonName: "Conteo físico",

    userId: 2,
    responsibleName: "María Torres",

    quantity: 2,

    previousStock: 18,
    newStock: 20,

    observation:
      "Diferencia encontrada durante conteo físico.",

    date: "2026-10-05T11:45:00",

    state: "REGISTRADO",
  },
];

export const mockCategories: CatalogItem[] = [
  {
    id: 1,
    name: "Polos",
    description:
      "Polos clásicos, piqué y cuello V.",
    state: "ACTIVO",
  },
  {
    id: 2,
    name: "Camisas",
    description:
      "Camisas formales y casuales.",
    state: "ACTIVO",
  },
  {
    id: 3,
    name: "Pantalones",
    description:
      "Pantalones, jeans y chinos.",
    state: "ACTIVO",
  },
  {
    id: 4,
    name: "Casacas",
    description:
      "Casacas y prendas exteriores.",
    state: "ACTIVO",
  },
];

export const mockModels: CatalogItem[] = [
  {
    id: 1,
    name: "Classic",
    description: "Corte tradicional.",
    state: "ACTIVO",
  },
  {
    id: 2,
    name: "Slim Fit",
    description: "Corte entallado.",
    state: "ACTIVO",
  },
  {
    id: 3,
    name: "Urban",
    description: "Diseño casual urbano.",
    state: "ACTIVO",
  },
  {
    id: 4,
    name: "Executive",
    description: "Línea formal.",
    state: "ACTIVO",
  },
];

export const mockMaterials: CatalogItem[] = [
  {
    id: 1,
    name: "Algodón",
    state: "ACTIVO",
  },
  {
    id: 2,
    name: "Lino",
    state: "ACTIVO",
  },
  {
    id: 3,
    name: "Denim",
    state: "ACTIVO",
  },
  {
    id: 4,
    name: "Gabardina",
    state: "ACTIVO",
  },
  {
    id: 5,
    name: "Poliéster",
    state: "ACTIVO",
  },
];

export const mockGenders: CatalogItem[] = [
  {
    id: 1,
    name: "Hombre",
    state: "ACTIVO",
  },
  {
    id: 2,
    name: "Mujer",
    state: "ACTIVO",
  },
  {
    id: 3,
    name: "Unisex",
    state: "ACTIVO",
  },
];

export const mockColors: CatalogItem[] = [
  {
    id: 1,
    name: "Azul marino",
    state: "ACTIVO",
  },
  {
    id: 2,
    name: "Blanco",
    state: "ACTIVO",
  },
  {
    id: 3,
    name: "Negro",
    state: "ACTIVO",
  },
  {
    id: 4,
    name: "Beige",
    state: "ACTIVO",
  },
];

export const mockSizes: CatalogItem[] = [
  {
    id: 1,
    name: "S",
    state: "ACTIVO",
  },
  {
    id: 2,
    name: "M",
    state: "ACTIVO",
  },
  {
    id: 3,
    name: "L",
    state: "ACTIVO",
  },
  {
    id: 4,
    name: "XL",
    state: "ACTIVO",
  },
];

export const mockUsers: User[] = [
  {
    id: 1,
    name: "Carlos Mendoza",
    email: "carlos.mendoza@ricardos.pe",
    phone: "999 999 999",

    roleId: 1,
    roleName: "Administrador",

    state: "ACTIVO",
  },

  {
    id: 2,
    name: "María Torres",
    email: "maria.torres@ricardos.pe",
    phone: "988 888 888",

    roleId: 2,
    roleName: "Almacén",

    state: "ACTIVO",
  },

  {
    id: 3,
    name: "Luis Ramírez",
    email: "luis.ramirez@ricardos.pe",
    phone: "977 777 777",

    roleId: 3,
    roleName: "Consulta",

    state: "INACTIVO",
  },
];

export const mockRoles: Role[] = [
  {
    id: 1,
    name: "Administrador",
    description:
      "Acceso completo a todos los módulos del sistema.",

    userCount: 1,
    permissionCount: 20,

    state: "ACTIVO",
  },

  {
    id: 2,
    name: "Almacén",
    description:
      "Gestión de inventario, variantes y movimientos.",

    userCount: 1,
    permissionCount: 12,

    state: "ACTIVO",
  },

  {
    id: 3,
    name: "Consulta",
    description:
      "Acceso únicamente para consultas.",

    userCount: 1,
    permissionCount: 5,

    state: "ACTIVO",
  },
];

export const mockReasons: Reason[] = [
  {
    id: 1,
    name: "Compra a proveedor",
    description:
      "Ingreso de mercadería recibida de un proveedor.",
    movementType: "Entrada",
    state: "ACTIVO",
  },
  {
    id: 2,
    name: "Ingreso por producción",
    description:
      "Ingreso de prendas terminadas provenientes de producción.",
    movementType: "Entrada",
    state: "ACTIVO",
  },
  {
    id: 3,
    name: "Devolución de cliente",
    description:
      "Ingreso por devolución de mercadería apta.",
    movementType: "Entrada",
    state: "ACTIVO",
  },
  {
    id: 4,
    name: "Venta",
    description:
      "Salida de mercadería por venta.",
    movementType: "Salida",
    state: "ACTIVO",
  },
  {
    id: 5,
    name: "Merma o deterioro",
    description:
      "Salida por pérdida, daño o deterioro.",
    movementType: "Salida",
    state: "ACTIVO",
  },
  {
    id: 6,
    name: "Uso interno",
    description:
      "Salida de mercadería para uso interno.",
    movementType: "Salida",
    state: "ACTIVO",
  },
  {
    id: 7,
    name: "Devolución a proveedor",
    description:
      "Salida de mercadería devuelta al proveedor.",
    movementType: "Salida",
    state: "ACTIVO",
  },
  {
    id: 8,
    name: "Corrección de inventario",
    description:
      "Regularización después de verificar físicamente el inventario.",
    movementType: "Ajuste",
    state: "ACTIVO",
  },
  {
    id: 9,
    name: "Conteo físico",
    description:
      "Ajuste realizado después de un conteo físico.",
    movementType: "Ajuste",
    state: "ACTIVO",
  },
];