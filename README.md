# Ricardo's Inventario — avance APF3

Proyecto con frontend React/TypeScript existente y backend Java para iniciar la migración a una arquitectura MVC/DAO.

## Requisitos
- Node.js 22 o compatible con Vite 8.
- Java 21.
- Maven 3.9+.

## Frontend
```bash
cd frontend
npm install
npm run dev
```
Por defecto, `VITE_USE_MOCKS=true` mantiene el modo local y el diseño actual.

## API Java
```bash
cd backend
mvn test
mvn spring-boot:run
```
La API queda en `http://localhost:8080`. Para probar el CRUD Java desde el frontend, cambia `VITE_USE_MOCKS=false` en `frontend/.env` y reinicia Vite. La API de productos y el reporte Excel están implementados; los otros módulos aún usan almacenamiento local.

## Reporte Excel
Con la API en marcha abre `http://localhost:8080/api/reportes/productos.xlsx`.

## Estructura
- `frontend/`: interfaz React existente.
- `backend/`: API REST Java Spring Boot, MVC, servicio, DAO, persistencia H2 y pruebas unitarias.
- `docs/ARQUITECTURA.md`: arquitectura, SOLID, TDD, librerías y límites de seguridad.

## Antes de entregar
1. Ejecutar `npm run build` y `npm run lint` dentro de `frontend`.
2. Ejecutar `mvn test` dentro de `backend`.
3. Crear commits descriptivos y subirlos a GitHub desde tu propia cuenta. No se ha realizado un push remoto desde este entorno.
4. Completar autenticación/autorización backend, CRUD Java de movimientos/usuarios/catálogos, diagramas finales y presentación oral según la rúbrica APF3.
