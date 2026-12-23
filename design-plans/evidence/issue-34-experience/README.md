# Evidencia · issue #34 · señal en directo

Capturas del build local (`node scripts/serve-dist.mjs`) en Chromium, a 1440 × 900 en escritorio y a 390 × 844 (DPR 2) en móvil. `before-*` corresponde a `c50a995` (main) y el resto a la rama de la issue.

| Archivo | Vista |
| --- | --- |
| `before-desktop-es-hero.webp`, `before-mobile-es-hero.webp` | Hero antes del cambio |
| `desktop-es-light-hero.webp`, `desktop-en-light-hero.webp` | Hero tras la entrada, ES y EN |
| `desktop-es-dark-hero-pointer.webp` | Retícula iluminada bajo el puntero, tema oscuro |
| `desktop-es-reduced-hero.webp`, `mobile-en-reduced-hero.webp` | `prefers-reduced-motion: reduce` |
| `mobile-es-light-hero.webp`, `mobile-en-dark-hero.webp` | Hero en móvil |
| `desktop-es-light-viajeroshub.webp` | Escena de ViajerosHub abierta con el scroll |
| `mobile-es-light-experience.webp` | Cabecera de Experiencia con su regla de capítulo |
| `desktop-en-dark-contact.webp`, `desktop-es-light-contact-pointer.webp`, `mobile-en-light-contact.webp` | Panel de contacto |

Lighthouse (`npm run check:lighthouse`, servidor local sin compresión, dos ejecuciones por página):

| | Antes (`c50a995`) | Después |
| --- | --- | --- |
| Rendimiento ES / EN | 98 / 98 | 97–98 / 97–98 |
| Accesibilidad, buenas prácticas y SEO | 100 | 100 |
| LCP ES / EN | 1955 / 1955 ms | 2103–2104 / 2103–2106 ms |
| CLS ES / EN | 0.013 / 0.000 | 0.000 / 0.002 |
| HTML `/` (CSS inline) | 104 245 B (52 047 B) · 25 424 B gzip | 113 209 B (59 765 B) · 27 550 B gzip |
| JS de la página | 5874 B · 2308 B gzip | 8016 B · 2924 B gzip |

Corrección de revisión (`ccd9d25`): las animaciones ligadas al scroll pasan a longhands porque la minificación las fusionaba en un shorthand `animation: … view()` que los navegadores descartan. Lighthouse aislado, tres ejecuciones alternas por build:

| | Antes (`a2fe7d3`) | Después (`ccd9d25`) |
| --- | --- | --- |
| Rendimiento ES / EN | 97–98 / 97–98 | 97–98 / 97–98 |
| LCP ES / EN (mediana) | 2104 / 2103 ms | 2104 / 2103 ms |
| CLS ES / EN (máx.) | 0.013 / 0.002 | 0.013 / 0.002 |

Ambas medianas quedan dentro del presupuesto de `DESIGN.md` (2214 ms ES, 2208 ms EN).

Segunda corrección de revisión (`2d3ef9f`): `.nomads-browser` usa `overflow: clip` en lugar de `hidden` (que lo convertía en contenedor de scroll y fijaba el progreso de `stage-settle` en ~0.97) y `phone-depth` usa `animation-range: cover`, porque la forma larga `entry 0% exit 100%` se compilaba como `entry exit 0%`. Lighthouse aislado (servidor local sin compresión, Chrome nuevo por ejecución, bloqueo exclusivo de `portfolio-check`), tres ejecuciones alternas por build:

| | Antes (`acbf93c`) | Después (`2d3ef9f`) |
| --- | --- | --- |
| Rendimiento ES / EN | 97–98 / 97 | 97–98 / 97–98 |
| Accesibilidad, buenas prácticas y SEO | 100 | 100 |
| LCP ES / EN (mediana) | 2103 / 2112 ms | 2106 / 2102 ms |
| LCP ES / EN (rango) | 2102–2107 / 2104–2254 ms | 2102–2107 / 2102–2105 ms |
| CLS ES / EN (máx.) | 0.013 / 0.002 | 0.013 / 0.008 |

Ampliado a 28 ejecuciones por build y página (112 en total, mismo protocolo): mediana de LCP 2103 / 2104 ms antes y 2104 / 2104 ms después (ES / EN), rendimiento 97–98 y CLS ≤ 0.016 en todas. Las medianas quedan dentro del presupuesto de `DESIGN.md` (2214 ms ES, 2208 ms EN).

Variación de LCP: 3 de las 112 muestras (2 antes, 1 después) dan 2254–2256 ms, por encima del objetivo de `DESIGN.md` y por debajo del umbral de 2500 ms de `check:lighthouse`. En las tres el elemento LCP es el mismo (`p.hero-redesign__lead`, texto), el FCP simulado no cambia (1954–1956 ms) y el LCP observado tampoco (176–187 ms); la diferencia es exactamente 150 ms, el `rttMs` de la simulación Lantern. Es un salto de red más en el grafo simulado según el orden en que la traza real registra fuentes, scripts y tareas alrededor del primer pintado (todo cae a ~180 ms en local), no un cambio del código: aparece en ambos builds. `check:lighthouse` hace una sola ejecución por página, así que en CI puede salir alguna muestra de ~2255 ms aunque la mediana se mantenga en ~2104 ms.

En CI (una ejecución por página) el escalón es más frecuente: `a2fe7d3` dio 2104 / 2104 ms en su ejecución original y 2254 / 2253 ms al relanzarla sobre el mismo commit; `acbf93c` dio 2255 / 2253 ms y `3f51ae1` 2254 / 2252 ms. Como sale también en `a2fe7d3`, donde las animaciones de scroll no se aplicaban, no se debe a ellas: depende del runner. En local, con Chrome limitado a un núcleo (`taskset`) o en Docker con `--cpus=2`, `a2fe7d3` y `2d3ef9f` dieron 2103–2106 ms en las 28 muestras.
