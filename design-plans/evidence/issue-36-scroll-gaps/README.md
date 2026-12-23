# Evidencia · issue #36 · bloques vacíos al hacer scroll

Capturas del build local (`node scripts/serve-dist.mjs`) en Chromium, con `prefers-reduced-motion: no-preference`. Escritorio a 1440 × 900; móvil a 390 × 844 (Pixel 7, DPR 2.625); móvil pequeño a 360 × 640. `before-*` es `main` en `43baf24`; `after-*` es la rama de la issue.

## Causa

`scroll-flow.ts` reservaba el recorrido extra como `padding-block-end` del contenedor `[data-scroll-track]`, que estaba **dentro** de la tarjeta, y trasladaba la lista hacia abajo con `translate` a medida que se avanzaba. La tarjeta crecía con la reserva, y la lista bajaba dentro de ella, así que la parte superior del bloque quedaba vacía: la franja que marca la captura de la issue.

## Capturas

| Antes | Después | Vista |
| --- | --- | --- |
| `before-mobile-es-dark-agent-flow.webp` | `after-mobile-es-dark-agent-flow.webp` | Flujo de agentes, mismo paso en curso (Tech Lead), tema oscuro: el caso de la issue |
| `before-mobile-es-light-agent-flow.webp` | `after-mobile-es-light-agent-flow.webp` | Lo mismo en tema claro |
| `before-desktop-es-light-agent-flow.webp` | `after-desktop-es-light-agent-flow.webp` | Flujo de agentes en escritorio |
| `before-desktop-es-light-portfolio-run.webp` | `after-desktop-es-light-portfolio-run.webp` | Ejecución del portfolio |
| `before-mobile-en-light-integration.webp` | `after-mobile-en-light-integration.webp` | Integración Booking → GIATA, EN |
| `before-desktop-en-light-nomads-arch.webp` | `after-desktop-en-dark-nomads-arch.webp` | Capas de ViajerosHub, EN |
| | `after-small-es-dark-agent-flow.webp` | 360 × 640: el bloque, más alto que la vista, se desliza fijado y cubre la vista |
| | `after-mobile-en-dark-nomads-task.webp` | Cronología de la tarea de ViajerosHub |

Las capturas `before-*` salvo las del flujo de agentes en móvil se tomaron en la posición con la mayor franja vacía visible de cada bloque; las `after-*`, con el paso central a mitad de avance.

## Medición

Barrido de toda la página cada 8 px (12 px en 360 × 640), ES y EN. «Deriva» es cuánto se mueve la lista dentro de su bloque; «franja» es la mayor altura visible del bloque sin lista. Valores en px de CSS, ES (EN igual salvo donde se indica).

| Vista | Flujo | Deriva antes → después | Franja antes → después |
| --- | --- | --- | --- |
| 1440 × 900 | Agentes | 1037 → 0 | 327 → 0 |
| 1440 × 900 | Ejecución del portfolio | 222 → 0 | 131 → 0 |
| 1440 × 900 | Integración | 67 → 0 | 62 → 0 |
| 1440 × 900 | Arquitectura | 318 → 0 | 178 → 0 |
| 390 × 844 | Agentes | 1489 (EN 1516) → 0 | 367 → 0 |
| 390 × 844 | Ejecución del portfolio | 259 → 0 | 144 → 0 |
| 390 × 844 | Integración | 554 → 0 | 254 → 0 |
| 390 × 844 | Arquitectura | 904 (EN 949) → 0 | 323 → 0 |
| 360 × 640 | Agentes | 1828 (EN 1949) → 0 | 303 → 0 |
| 360 × 640 | Arquitectura | 1244 (EN 1199) → 0 | 290 → 0 |

La cronología de la tarea no tiene fondo propio y no se cuenta. En todas las vistas y en ambos idiomas, el nodo del paso en curso quedó siempre entre la cabecera y el borde inferior, y la altura total de la página es idéntica a la de `main` (el recorrido y el ritmo de 3,6× no cambian).
