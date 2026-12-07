# Arquitectura de Ricardo's Inventario

## Componentes

- **Frontend:** React + TypeScript + Vite + TailwindCSS. Mantiene las páginas y componentes UX/UI existentes.
- **API:** Java 21 + Spring Boot 3.5, REST bajo `/api`.
- **MVC:** `controller` recibe HTTP; `service` contiene reglas de negocio; `model` representa entidades.
- **DAO:** `repository` contiene interfaces Spring Data JPA para aislar el acceso a datos.
- **Persistencia:** H2 en archivo local para desarrollo; se puede cambiar por un motor administrado mediante configuración.
- **Validación:** Jakarta Bean Validation en DTO de entrada, validación de SKU duplicado y respuestas de error consistentes.

```mermaid
flowchart TD
  UI[React UI / Pages] -->|HTTP JSON| C[ProductController]
  C --> S[ProductService]
  S --> R[ProductRepository / DAO]
  R --> DB[(H2 Database)]
  S --> X[ProductExcelService]
  X --> POI[Apache POI XLSX]
```

## Principios SOLID aplicados

- **S:** controller, servicio, repositorio y exportador tienen responsabilidades separadas.
- **D:** `ProductService` recibe `ProductRepository` por constructor; depende de una abstracción de persistencia.
- **O/L/I:** las interfaces de repositorio y contratos DTO mantienen una superficie pequeña y extensible. No se afirma que todos los principios estén agotados en toda la aplicación; deben evaluarse a medida que se incorporen más módulos.

## TDD

Se incluyen pruebas unitarias de `ProductService` para SKU duplicado, producto inexistente y normalización de datos. Flujo recomendado para el desarrollo restante: escribir una prueba fallida, implementar el mínimo, refactorizar y ejecutar `mvn test`.

## Librerías

- **Google Guava:** precondición para identificadores requeridos.
- **Apache Commons Lang:** normalización y validación de texto.
- **Apache POI:** exportación de productos a Excel.
- **Logback:** logging vía configuración predeterminada de Spring Boot.

## Seguridad y limitaciones

- DTO con validación de entradas y longitudes; errores no exponen stack traces.
- CORS restringido a `localhost:5173` y `127.0.0.1:5173` para desarrollo.
- Este avance no incorpora autenticación/autorización robusta de backend. No desplegar públicamente ni almacenar datos sensibles hasta integrar Spring Security, contraseñas con hash, autorización por roles, gestión de secretos y pruebas de seguridad.
- H2 en archivo está pensado para desarrollo/demo, no como configuración de producción.

## Rutas implementadas

- `GET /api/productos`
- `GET /api/productos/{id}`
- `POST /api/productos`
- `PUT /api/productos/{id}`
- `DELETE /api/productos/{id}`
- `GET /api/reportes/productos.xlsx`

Movimientos, usuarios y catálogos continúan en modo LocalStorage/mock hasta implementar sus entidades, DAO, servicios, controladores y pruebas Java.
