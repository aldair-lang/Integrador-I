# Ricardo's Inventario

PWA frontend construida con React, TypeScript, Vite y Tailwind CSS. La versión actual funciona en modo local sin backend, mediante `localStorage` del navegador.

## Requisitos

- Node.js 20.19+ o 22.12+
- npm

## Ejecutar en desarrollo

```bash
cd frontend
npm install
npm run dev
```

## Validar el proyecto

```bash
npm run build
npm run lint
```

## Acceso de demostración

- Correo: `carlos.mendoza@ricardos.pe`
- Contraseña: `123456`

El inicio de sesión sigue siendo de demostración y no constituye autenticación segura para producción.

## Funcionalidades locales

- Productos: crear, consultar, editar, buscar, filtrar y eliminar (no permite eliminar productos con variantes asociadas).
- Variantes: crear, editar, buscar y eliminar; se validan SKU y cantidades.
- Movimientos: registrar entradas, salidas y ajustes; las salidas no permiten stock negativo y actualizan el stock de la variante y del producto.
- Catálogos: CRUD de categorías, modelos, materiales, géneros, colores, tallas y motivos de movimiento.
- Usuarios y roles: crear, consultar, editar y eliminar, con validaciones básicas de duplicados y relaciones.
- Sesión: token y usuario de demostración se conservan en el almacenamiento local.

## Persistencia y límites

Los datos se guardan en `localStorage` en el navegador y permanecen al recargar la página. No se sincronizan entre navegadores ni dispositivos, no hay copias de seguridad automáticas y el usuario puede borrarlos desde la configuración del navegador. No se deben almacenar contraseñas reales ni información sensible. Para producción se requiere autenticación y autorización en un backend.

Las claves usan el prefijo `ricardos_`. Los mocks se utilizan para inicializar cada conjunto de datos solamente cuando su clave aún no existe. Borrar una clave manualmente hace que se vuelva a inicializar con los datos de demostración la siguiente vez que el servicio se ejecute.
