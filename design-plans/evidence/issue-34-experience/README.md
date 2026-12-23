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
