# BeGo · Cargo Orders (Prueba Front-End)

Implementación de las pantallas **Cargo Orders** y **Cargo Details** del examen técnico de BEGO/BRAME, consumiendo la API mock provista.

## Stack

- React 19 + TypeScript
- Vite
- React Router
- SCSS Modules (sin librerías de UI)

## Correr localmente

```bash
npm install
npm run dev
```

## Estructura

```
src/
  api/          fetch a los endpoints REST
  components/   piezas reutilizables (OrderCard, DestinationRow, StatusStepper, etc.)
  pages/        CargoOrders (listado) y CargoDetails (detalle)
  types/        tipos del dominio Order
  utils/        formateo de fechas/direcciones
  styles/       variables y mixins SCSS globales
```

## Endpoints usados

- `GET /orders/upcoming` → listado de órdenes (pantalla Cargo Orders). Es el único endpoint que regresa un **array**, por lo que también es la única fuente de datos para los tabs.
- `GET /orders` → detalle de una orden (pantalla Cargo Details). Aunque el README de la prueba lo llama "Todos los pedidos", el JSON que realmente entrega es un **solo objeto** con el detalle completo del pedido (cargo, pricing, driver, truck, status_list, contact_info por destino), no una lista. Por su shape, solo puede alimentar la pantalla de detalle, nunca un listado. Además siempre regresa el mismo pedido sin importar el id, así que la navegación a `/orders/:id` queda lista para apuntar a un futuro `GET /orders/:id` real.

## Decisiones y supuestos

- Los tabs **Upcoming / Completed / Past** se derivan en cliente del array de `/orders/upcoming` usando `status` (1 = asignada, 3 = finalizada) y qué tan reciente es `end_date`, ya que no existe otro endpoint que entregue un listado distinto por tab. Upcoming muestra el array completo (asignadas + en tránsito, como en el Figma); Completed/Past filtran las de `status 3` por antigüedad.
- Si `driver_thumbnail` / `thumbnail` viene vacío o nulo, se muestra un avatar por defecto (`Avatar` component).
- Tipografía: Open Sans (vía Google Fonts), como indica el README de la prueba.
- Layout mobile-first (max-width 480px, centrado), responsive hasta desktop.
