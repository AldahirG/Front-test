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

- `GET /orders/upcoming` → listado de órdenes (pantalla Cargo Orders).
- `GET /orders` → detalle de una orden (pantalla Cargo Details). El mock siempre regresa el mismo pedido sin importar el id, así que la navegación a `/orders/:id` queda lista para apuntar a un futuro `GET /orders/:id` real.

## Decisiones y supuestos

- Los tabs **Upcoming / Completed / Past** se derivan del campo `status` (1 = asignada, 3 = finalizada) y de qué tan reciente es `end_date`, ya que el mock no expone un endpoint distinto por tab.
- Si `driver_thumbnail` / `thumbnail` viene vacío o nulo, se muestra un avatar por defecto (`Avatar` component).
- Tipografía: Open Sans (vía Google Fonts), como indica el README de la prueba.
- Layout mobile-first (max-width 480px, centrado), responsive hasta desktop.
