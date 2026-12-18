# ArkTech Labs – Sistema de Inventario y Ventas

Prueba técnica Front End. Aplicación web para administrar productos, inventario y ventas, con autenticación, control de roles, dashboard analítico y persistencia local simulando una API REST.

🔗 **Demo:** [https://arktech-frontend-mu.vercel.app)](https://arktech-frontend-mu.vercel.app)

## Tecnologías

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS v4 (dark mode por clase)
- Zustand (estado de sesión y rol)
- Recharts (gráficos de línea, barras y dona)
- Lucide React (iconografía)
- Sonner (notificaciones)
- Plus Jakarta Sans (tipografía)
- LocalStorage como persistencia simulada

## Instalación y ejecución

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000). Serás redirigido a `/login` si no hay sesión.

### Usuarios de demostración

| Rol | Correo | Contraseña |
| --- | --- | --- |
| Administrador | admin@arktech.com | admin123 |
| Vendedor | vendedor@arktech.com | vendedor123 |

Las contraseñas se almacenan como hash SHA-256 (`crypto.subtle.digest`), nunca en texto plano. En la pantalla de login hay botones de acceso rápido que rellenan las credenciales.

### Matriz de permisos

| Funcionalidad | Administrador | Vendedor |
| --- | --- | --- |
| Iniciar / cerrar sesión | ✅ | ✅ |
| Dashboard operativo (activos, disponibles, stock bajo, inactivos, ventas realizadas) | ✅ | ✅ |
| Métricas de dinero (valor inventario, utilidad potencial, ingresos, utilidad bruta) | ✅ | ❌ |
| Gráfico de ventas últimos 7 días | Ingresos ($) | Número de ventas |
| Gráfico de categorías (valor de inventario) | ✅ | ❌ |
| Lista de stock bajo | ✅ | ✅ |
| Listar / buscar / filtrar productos | ✅ | ✅ |
| Crear, editar y desactivar productos | ✅ | ❌ |
| Registrar ventas | ✅ | ✅ |
| Ver historial y detalle de ventas | ✅ | ✅ |

## Funcionalidades

### Autenticación y sesión

- Login y logout con validación de credenciales.
- Contraseñas almacenadas como hash SHA-256.
- Sesión en `localStorage` (`arktech_session`) + cookie espejo (`arktech_session=1`) para el middleware.
- Protección de rutas con `src/middleware.ts`: sin sesión redirige a `/login`.
- Logout limpia `localStorage`, cookie y estado en memoria, y fuerza reevaluación del middleware.
- Dos roles: administrador y vendedor.

### Productos

- Listado con búsqueda por nombre, filtro por categoría, filtro por estado (todos / activos / inactivos), ordenamiento por nombre o precio y paginación (8 por página).
- CRUD completo con validaciones: SKU único, precios y stock no negativos, precio de venta ≥ precio de compra.
- Eliminación lógica: el producto pasa a inactivo, no se borra.
- Selector de estado en el formulario para activar/desactivar manualmente.
- Estados de carga (skeletons), estado vacío y notificaciones de éxito/error.

### Ventas

- Registro de venta con uno o varios productos.
- Validación de stock en tiempo real (no permite vender más de lo disponible).
- Cálculo automático de total y utilidad.
- Descuento atómico de inventario: valida todos los ítems antes de escribir; si algo falla, no queda registro parcial ni se descuenta stock.
- Historial de ventas con detalle expandible (ítems, cantidades, subtotales).
- Registro del usuario responsable (nombre y rol) en cada venta.

### Dashboard

- **Administrador:** productos activos, disponibles, stock bajo, inactivos, valor de inventario, utilidad potencial, ventas realizadas, ingresos totales y utilidad bruta.
- **Vendedor:** productos activos, disponibles, stock bajo, inactivos y ventas realizadas (sin métricas de dinero).
- Gráfico de línea de los últimos 7 días: ingresos para admin, número de ventas para vendedor.
- Gráfico de barras con valor de inventario por categoría (solo admin).
- Gráfico de dona con distribución del estado del inventario.
- Lista de productos con stock bajo.

### Interfaz

- Responsive (desktop, tablet y móvil) con navegación inferior en móvil.
- Modo claro/oscuro persistente, sin flash al cargar.
- Tipografía Plus Jakarta Sans y paleta neutra (zinc) con acento teal.
- Navegación y contenido adaptados al rol.

## Reglas de negocio implementadas

- No se pueden vender cantidades superiores al stock disponible.
- No se permiten precios ni cantidades negativas.
- El SKU es único (validado en creación y edición).
- Una venta descuenta inventario de forma atómica: se valida todo antes de escribir.
- Si una venta falla, no queda registro parcial ni se modifica el stock.
- El vendedor puede consultar productos y registrar ventas; no puede crear, editar ni desactivar productos.
- Solo el administrador puede gestionar productos y ver métricas de dinero.
- Las validaciones existen en la capa de servicios, independientemente de las validaciones del formulario.

## Decisiones de arquitectura

### Capa de servicios (`src/services/`)

`authService`, `productService` y `saleService` simulan una API REST. Todas las funciones son `async`, introducen una latencia artificial y devuelven `{ data, status, message }` con códigos coherentes (200, 201, 400, 401, 404, 409). Los componentes no acceden directamente a `localStorage`.

**Migración a backend real:** se reemplaza la implementación interna de cada método por `fetch('/api/...')`. Los componentes, hooks y tipos no cambian. El contrato coincide con `openapi.yaml`.

### Atomicidad en ventas

`saleService.create` valida todos los ítems (existencia, estado activo, cantidades positivas, stock suficiente considerando duplicados en la misma venta) antes de escribir. Si cualquier validación falla, devuelve el error y no modifica el inventario ni persiste la venta. En producción esto equivaldría a una transacción de base de datos.

### Seguridad

- Contraseñas con SHA-256.
- Protección de rutas vía middleware + verificación en cliente.
- Validaciones en el servicio (equivalente a validaciones de backend).
- Logout limpia cookie y `localStorage`, y fuerza `router.refresh()` para reevaluar el middleware.
- En producción: JWT en backend, cookie `HttpOnly`, HTTPS y bcrypt/argon2.

### Eliminación lógica

`productService.remove` marca el producto como inactivo. Los inactivos no cuentan para el inventario operativo ni para las métricas de dinero, pero son consultables con el filtro de estado y pueden reactivarse desde el formulario de edición.

### Roles

`useRoleStore` mantiene la sesión y el rol actual. El dashboard, la navegación y las acciones de productos se adaptan al rol. El vendedor tiene acceso operativo (consulta y ventas) pero no a la gestión de productos ni a métricas de rentabilidad.

### Persistencia y seeding

En el primer arranque se siembran:

- 20 productos (18 activos, 2 inactivos) en `arktech_products`.
- 9 ventas distribuidas en los últimos 7 días en `arktech_sales`.
- 2 usuarios (admin y vendedor) en `arktech_users`.

Para reiniciar los datos, limpiar esas claves en `localStorage` y recargar.

## Estructura del proyecto

```text
src/
├── app/
│   ├── login/page.tsx
│   └── (app)/
│       ├── layout.tsx          # Shell: Sidebar, Header, MobileNav
│       ├── page.tsx            # Dashboard
│       ├── productos/page.tsx
│       └── ventas/page.tsx
├── components/
│   ├── layout/                 # Sidebar, Header, MobileNav
│   ├── dashboard/              # StatCard, CategoryChart, SalesChart, StockDonut, LowStockList
│   ├── products/               # ProductTable, ProductForm, Filters
│   └── ui/                     # ConfirmDialog
├── hooks/                      # useProducts, useTheme
├── lib/validations.ts
├── services/                   # authService, productService, saleService
├── store/useRoleStore.ts
├── types/product.ts
└── middleware.ts
```

## Modelo de base de datos (para migración)

```mermaid
erDiagram
    USERS ||--o{ SALES : registra
    SALES ||--|{ SALE_ITEMS : contiene
    PRODUCTS ||--o{ SALE_ITEMS : incluye

    USERS {
        int id PK
        string nombre
        string email
        string password_hash
        string rol
    }

    SALES {
        int id PK
        datetime fecha
        int user_id FK
        decimal total
        decimal utilidad
    }

    PRODUCTS {
        int id PK
        string nombre
        string sku
        string categoria
        decimal precio_compra
        decimal precio_venta
        int stock
        int stock_minimo
        string estado
        datetime created_at
    }

    SALE_ITEMS {
        int id PK
        int sale_id FK
        int product_id FK
        int cantidad
        decimal precio_unitario
        decimal subtotal
    }
```

## Documentación de la API

Ver `openapi.yaml` en la raíz. Endpoints cubiertos por los servicios:

- `POST /api/auth/login`, `POST /api/auth/logout`
- `GET/POST/PUT/DELETE /api/products`
- `GET/POST /api/sales`
- `GET /api/dashboard`

## Limitaciones y mejoras futuras

- Persistencia en LocalStorage; en producción migrar a MySQL + backend Node.
- Autenticación simulada en cliente; en producción JWT + bcrypt en backend.
- Sin pruebas unitarias; se añadirían con Vitest sobre `validateProduct` y `saleService`.
- El seeding inicial de productos y ventas se ejecuta una vez; para reiniciar datos, limpiar `arktech_products`, `arktech_sales`, `arktech_users` y `arktech_session` en LocalStorage.
