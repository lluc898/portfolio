# Rediseño del portfolio: concepto y handoff de implementación

Revisado el: `2026-12-11`
Escrito sobre: `a824f4b8110822d8ad4314726881f476b335a5a9` (`main`)
Clasificación del producto: `Web`
Plataforma y stack: sitio estático Astro 7.2 + TypeScript 6 + Tailwind CSS 4 (`@tailwindcss/vite`) + CSS global; rutas `/` (ES), `/en` (EN) y `/404`; despliegue en Vercel; Vercel Web Analytics; E2E con Playwright (Chromium escritorio y Pixel 7).
Origen del encargo: issue [#12](https://github.com/lluc898/portfolio/issues/12) (brief del usuario; es la fuente principal y prevalece sobre `DESIGN.md` y `CODEX.md` cuando se contradicen).
Autor: agente `senior-product-designer` con la skill `improve-ui`.
Veredicto sobre la interfaz actual: **Changes required before merge**. La web actual funciona y es accesible, pero no cumple el brief de #12: incluye proyectos que hay que retirar, la sección de IA es genérica y el diseño no tiene la energía que pide el usuario. Ver §2.

> Autorización: el usuario **autoriza expresamente un rediseño total** (issue #12, §1). Este documento no mantiene la identidad visual actual. Sí se conservan la marca personal (nombre, foto y tono profesional), los datos de contacto, LinkedIn, la foto (el archivo no se modifica) y el PDF del CV.

---

## 0. Reglas duras para quien implemente

1. **No inventes nada sobre Lluc.** Todo texto de este documento sale de: `src/components/PortfolioPage.astro` en `a824f4b`, `CODEX.md`, `cv/lluc-bosch-ramis.html`, el brief de #12, el repositorio público `lluc898/nomads` o el repositorio público `lluc898/codex-agents-skills`. Si necesitas un texto que no está aquí, para y pregunta (ver §13).
2. **Prohibido cualquier detalle de infraestructura**: IP, puertos, VPN, nombre o hardware de servidores, rutas internas (`/srv/...`), nombres de scripts internos, tokens o variables de entorno. Esto incluye no copiar fragmentos de PR o issues enlazados que los mencionen; se enlazan, no se citan.
3. **Cifras de GitHub**: todas viven en `src/data/evidence.ts` con su fecha de recuento (`countedAt`). Vuelve a contarlas el día que implementes con las consultas de §6.0 y actualiza número y fecha. No muestres ninguna cifra que no salga de esas consultas.
4. **OpenClaw**: solo se nombra. Sin detalles.
5. **Modelos**: sin benchmarks, porcentajes, precios ni cifras de modelos.
6. **ES y EN sincronizados**: cada texto existe en los dos idiomas en el mismo commit. La paridad la garantiza el tipo de `src/i18n/copy.ts` (§6.0).
7. **Sin dependencias pesadas, sin trackers nuevos y sin cookies.** La única dependencia nueva autorizada es `@fontsource-variable/bricolage-grotesque` (OFL-1.1). Vercel Web Analytics se mantiene tal como está (`check:analytics` lo exige) y no se añade nada más.
8. **Umbrales intocables**: `scripts/check-lighthouse.mjs` (performance ≥ 95, accessibility = 100, best-practices = 100, SEO = 100, LCP ≤ 2500 ms, CLS ≤ 0.1), `check:a11y` (html-validate `recommended,a11y`), `check-seo.mjs` y `check-links.mjs`. No se baja ningún umbral ni se desactiva ningún test. La única modificación permitida en `check-links.mjs` es **sustituir** los enlaces obligatorios de Neon/Futmondo por los de Nomads/IA y **añadir** comprobaciones (§10.2). La lista de enlaces obligatorios no puede quedar más corta que ahora (12 entradas).

---

## 1. Objetivo y alcance

### Objetivo

Que un recruiter entienda en 10 segundos **quién es Lluc** (Software Engineer en Dingus desde 07/2022, sector hotelero, backend + frontend) y **qué aporta de diferencial** (diseña, configura y opera equipos de agentes de IA con procesos de ingeniería alrededor, con evidencia pública en GitHub). Después debe poder comprobarlo con la experiencia y el caso Nomads, y contactar o descargar el CV sin buscar. La web tiene que ser más animada, más divertida y más impresionante, pero siempre profesional: si una animación compite con la lectura, se quita.

### Revisado

- `https://llucbosch.com/` (ES) a 1440×900 en claro y a 390×844 (móvil táctil) en claro: capturas Playwright del 2026-12-11.
- `https://llucbosch.com/en` a 1440×900 en oscuro: captura Playwright del 2026-12-11.
- `https://viajes.llucbosch.com/` a 1440×900: captura de la portada pública.
- Código fuente: `src/components/PortfolioPage.astro`, `Header.astro`, `SectionHeading.astro`, `src/layouts/BaseLayout.astro`, `src/pages/{index,en/index,404}.astro`, `src/styles/global.css`, `tests/e2e/*.spec.ts`, `playwright.config.ts`, `scripts/check-*.mjs`, `scripts/serve-dist.mjs`, `.github/workflows/ci.yml`, `vercel.json`, `astro.config.ts`, `package.json`, `cv/lluc-bosch-ramis.html`.
- Documentación: brief #12, `CODEX.md`, `DESIGN.md`, `README.md`, `docs/audits/2026-12-auditoria-portfolio.md`.
- Repositorio `lluc898/nomads` en `c9fbd89`: README, `docs/audits/*`, issues, PR y `docs/images/*`.
- Repositorio `lluc898/codex-agents-skills`: README, `skills/user/review-portfolio/SKILL.md`, `skills/user/recluiter/SKILL.md`, `agents/*.toml`, `skills/codex/improve-ui/*`.

### No revisado

- Lector de pantalla real (NVDA/VoiceOver): no disponible. Las afirmaciones de accesibilidad son de código y de capturas.
- Navegadores distintos de Chromium (Safari y Firefox): no hay WebKit/Firefox en las comprobaciones del repo. View Transitions y las animaciones ligadas al scroll se tratan como mejora progresiva.
- Texto del PDF `public/cv-lluc-bosch-ramis.pdf`: no hay herramienta de extracción disponible. La fuente HTML `cv/lluc-bosch-ramis.html` **no** menciona Neon ni Futmondo (ver §13).
- Lighthouse del estado actual: no lo he ejecutado. La línea base la mide el Developer en el bloque 1 (§9).
- Flujos autenticados de Nomads y su app nativa (solo se usan las capturas públicas del README).

---

## 2. Revisión del estado actual (hallazgos)

| Prioridad | Defectos verificados | Riesgos de implementación | Recomendaciones de diseño |
| --- | ---: | ---: | ---: |
| P0 | 0 | 0 | 0 |
| P1 | 3 | 0 | 0 |
| P2 | 2 | 1 | 1 |
| P3 | 1 | 0 | 1 |

### UI-001: el contenido contradice el brief (proyectos retirados)
- **Clasificación / prioridad:** defecto verificado · P1 · Web · `#proyectos`.
- **Observación:** se muestran Neon Led Spain (`PortfolioPage.astro:338-449`) y Futmondo Telegram Bot (`:451-592`); el brief (#12 §3) pide Nomads como único proyecto.
- **Corrección:** bloque 7 (§9). Nomads pasa a ser el único caso (§6.4). El caso profesional anonimizado de integración (`:594-658`) no es un proyecto personal: se traslada a Experiencia (§6.5).
- **Aceptación:** ni `dist/index.html` ni `dist/en/index.html` contienen "Neon", "Futmondo", `neonweb`, `futmondojobs` ni `neonledspain`; los assets `src/assets/projects/{neon-*,futmondo-*}` se borran.

### UI-002: la sección de IA no demuestra dominio real
- **Clasificación / prioridad:** defecto verificado · P1 · Web · `#ia`.
- **Observación:** `#ia` (`:683-741`) es una lista genérica de 4 pasos y 5 comprobaciones de CI. No muestra el equipo de agentes, la elección de modelos, las skills propias ni ninguna tarea real enlazada (brief §4). Además, `DESIGN.md §14` exige que la IA "no sea el centro del portfolio", lo que el brief deroga.
- **Corrección:** sección nueva §6.3.

### UI-003: `check-links.mjs` obliga a mantener enlaces que hay que retirar
- **Clasificación / prioridad:** defecto verificado · P1 · Web/CI.
- **Evidencia:** `scripts/check-links.mjs:65-78` exige `neonweb`, `futmondojobs`, su CI y tres URL de `neonledspain` en ES y EN.
- **Corrección:** §10.2. Se sustituyen por enlaces de Nomads e IA con el mismo número de entradas o más, y se añaden comprobaciones de enlaces prohibidos y de fuga de infraestructura. No es bajar un umbral: el umbral (todos los enlaces obligatorios presentes) se mantiene.

### UI-004: los CTA del hero se rompen a 390 px
- **Clasificación / prioridad:** defecto verificado · P2 · Web móvil · hero.
- **Evidencia:** en la captura a 390×844, "Ver proyectos" y "Descargar CV" ocupan dos líneas cada uno dentro de una rejilla de 2×2 con 4 botones de igual peso (`:49-66`).
- **Impacto:** no hay jerarquía de acción y el hero baja la propuesta de valor por debajo del primer pantallazo.
- **Corrección:** §6.2. Dos botones sólidos del mismo tamaño (IA y CV), a ancho completo en móvil, más el enlace "Ver experiencia", y email/LinkedIn/GitHub como fila de enlaces de texto con área táctil de 44 px.

### UI-005: la página en español mezcla etiquetas en inglés
- **Clasificación / prioridad:** defecto verificado · P2 · Web ES · hero e IA.
- **Evidencia:** "Engineering index", "Hotel products", "Booking engines", "Input / Verified output", "Portfolio / 2026", "Scroll to inspect" (`:69-90`) y la etiqueta de sección "AI-assisted development" (`:687`) aparecen en `/`.
- **Corrección:** todo el texto visible sale de `src/i18n/copy.ts` (§6.0). En ES solo se quedan en inglés los nombres propios y los términos técnicos que ya usa el CV (Software Engineer, Claude Code, Codex, skills, PR, CI, merge).

### UI-006: recorrido demasiado largo en móvil
- **Clasificación / prioridad:** recomendación de diseño · P2 · Web móvil.
- **Evidencia:** altura del documento a 390 px: 17 352 px (captura 2026-12-11), con tres casos de proyecto y un stack duplicado con la experiencia.
- **Corrección:** con la nueva arquitectura (§6) el objetivo aceptado es ≤ 17 000 px a 390 px en ES y EN; se mide tras recorrer toda la página y queda en la evidencia de cierre. Recortes adicionales se encolan para una issue posterior.

### UI-007: riesgo de contraste en la foto en modo oscuro
- **Clasificación / prioridad:** riesgo de implementación · P2.
- **Observación:** el retrato (`src/assets/profile/lluc-bosch-ramis.webp`, 720×836) tiene fondo blanco y un difuminado blanco en el borde inferior. Si se coloca sobre fondo oscuro sin marco, aparece un rectángulo blanco con bordes difusos.
- **Corrección:** el retrato se monta siempre dentro de una "tarjeta de identificación" con fondo `#FFFFFF` en ambos temas y un recorte CSS (§6.2). El archivo no se modifica.

### UI-008: la 404 solo está en español
- **Clasificación / prioridad:** defecto verificado · P3 · `/404` (`src/pages/404.astro`).
- **Corrección:** 404 bilingüe (§6.7).

### UI-009: el pie de página es genérico
- **Clasificación / prioridad:** recomendación de diseño · P3.
- **Evidencia:** "© 2026 · Diseñado y desarrollado con atención al detalle." (`:765`).
- **Corrección:** el pie de página pasa a aportar evidencia (historial de PR mantenido por agentes) (§6.6).

---

## 3. Concepto y dirección visual

### Concepto: **"Orquestado"**

La web se presenta como el sistema que Lluc construye: **nodos, conexiones y ejecuciones reales**. Cada sección es una etapa de un flujo; el elemento gráfico que lo une todo es el **nodo con su conector**. Es el mismo lenguaje del diagrama del equipo de agentes, de la arquitectura de Nomads y de la integración Pull → Transform → Push. La animación no es decoración: **reproduce ejecuciones reales** (un issue que se convierte en PR, pasa la CI y llega a producción) con datos y enlaces de GitHub.

**Justificación**

1. **El diferencial se convierte en la identidad.** El brief pide que la IA y la orquestación sean el diferenciador principal. Si el lenguaje visual (nodos y flujos) es el de la orquestación, la web lo comunica antes de leerla, sin necesidad de una nube de logos.
2. **"Divertido" con propósito.** El juego está en ver el sistema funcionar: un token que recorre el flujo, conectores que se dibujan, la CI que se pone en verde, un tema que se revela desde el botón. Todo ocurre una vez, termina en un estado estático legible y puede repetirse a demanda. No hay movimiento constante.
3. **Verificable antes que espectacular.** Cada animación importante tiene detrás un enlace a una PR o issue públicos, de modo que lo impresionante es, además, comprobable. Así se cumplen `CODEX.md §24` y la auditoría (que pide evidencia y no marketing).
4. **Profesional.** Tipografía editorial fuerte, papel cálido y tinta casi negra, un único color de señal (naranja coral) y un color secundario solo para distinguir familias de modelo. Nada de glassmorphism, gradientes de marketing ni WebGL.

### Rasgos de la dirección

- **Papel y tinta:** fondo claro cálido (`#F6F4EF`) y tinta (`#15140F`). En oscuro, carbón (`#0F0F0D`) con texto marfil (`#F3F1EA`).
- **Señal:** naranja coral (`#FF5B2E` / `#FF6B3D`) para el punto del nombre, los nodos activos, el CTA principal, el progreso de lectura y los estados "en curso". Es el único acento de marca.
- **Flujo:** verde azulado (`#0F8B8D` / `#2BB3B5`), solo para distinguir la familia de modelos Codex de la familia Claude (que usa la señal) y para el estado "CI ✓", siempre acompañado de forma y texto.
- **Tipografía display con carácter:** Bricolage Grotesque (grotesca expresiva y legible) para titulares; Inter para lectura; JetBrains Mono para metadatos, fechas, ID de PR y etiquetas.
- **Retícula de puntos:** fondo del hero con un patrón de puntos de 24 px y un foco suave que sigue al puntero (solo con puntero fino y movimiento permitido).
- **Tarjetas con borde de 1 px**, radios moderados y sombra solo al pasar el ratón.

---

## 4. Sistema de diseño

Implementación: `src/styles/tokens.css` (nuevo, variables CSS), `src/styles/motion.css` (nuevo), `src/styles/global.css` (reescrito: base, layout y componentes) importando los dos anteriores. Tailwind 4 sigue disponible para utilidades de layout; los tokens se exponen además con `@theme inline` para usarlos como utilidades (`bg-surface`, `text-muted`...). El modo oscuro mantiene la clase `.dark` en `<html>` y el `@custom-variant dark` actual.

### 4.1 Color

Contrastes calculados con la fórmula de luminancia relativa de WCAG 2.x (script local, 2026-12-11). "Texto" exige ≥ 4.5:1 y "UI/gráfico" exige ≥ 3:1.

#### Tema claro (`:root`)

| Token | Valor | Uso | Contraste verificado |
| --- | --- | --- | --- |
| `--bg` | `#F6F4EF` | Fondo de página | — |
| `--surface` | `#FFFFFF` | Tarjetas, paneles | — |
| `--surface-2` | `#ECE8E0` | Paneles hundidos, chips neutros | — |
| `--ink` | `#15140F` | Texto principal, botón primario | 16.78 en `--bg` · 18.44 en `--surface` · 15.09 en `--surface-2` |
| `--muted` | `#575349` | Texto secundario, metadatos | 6.98 `--bg` · 7.67 `--surface` · 6.27 `--surface-2` |
| `--border` | `#D9D4CA` | Divisores decorativos | decorativo (no transmite información) |
| `--border-strong` | `#8C8576` | Contorno de botones secundarios, controles y nodos inactivos | 3.33 `--bg` · 3.66 `--surface` · 3.00 `--surface-2` (UI ✓) |
| `--signal` | `#FF5B2E` | **Solo relleno**: punto del nombre, CTA de señal, marcadores de nodo activos, barra de progreso | `--ink` sobre `--signal`: 5.96 ✓. No usar como color de texto ni como único trazo informativo sobre fondo claro (2.81) |
| `--signal-ink` | `#B23A10` | Texto y trazos en color de señal: enlaces, conectores activos, iconos, anillo de foco | 5.45 `--bg` · 5.99 `--surface` · 4.90 `--surface-2` |
| `--signal-soft` | `#FFE4D9` | Fondo de chips "Claude" y "en curso" | `--signal-ink` encima: 4.95 ✓ · `--ink` encima: 15.24 ✓ |
| `--flow` | `#0F8B8D` | **Solo relleno o trazo grueso** de la familia Codex y de "CI ✓" | 3.75 en `--bg` (gráfico ✓). Sin texto pequeño encima |
| `--flow-ink` | `#0A6A6C` | Texto en color de flujo | 5.81 `--bg` · 6.38 `--surface` · 5.22 `--surface-2` |
| `--flow-soft` | `#D5EFEF` | Fondo de chips "Codex" | `--flow-ink` encima: 5.29 ✓ |
| `--ok` | `#176B3C` | Texto "CI ✓ / merged" | 5.96 `--bg` · 6.55 `--surface` · 5.36 `--surface-2` |
| `--focus` | `#B23A10` | Anillo de foco | 5.45 `--bg` · 5.99 `--surface` |
| `--header` | `rgb(246 244 239 / 0.86)` | Fondo del header con `backdrop-filter: blur(14px)` | texto encima = `--ink` |
| `--grid-dot` | `rgb(21 20 15 / 0.10)` | Puntos de la retícula | decorativo |
| `--shadow-hover` | `0 1px 2px rgb(21 20 15 / 0.06), 0 12px 28px -14px rgb(21 20 15 / 0.22)` | Elevación al pasar el ratón | — |
| `theme-color` | `#F6F4EF` | `<meta name="theme-color">` | — |

#### Tema oscuro (`.dark`)

| Token | Valor | Contraste verificado |
| --- | --- | --- |
| `--bg` | `#0F0F0D` | — |
| `--surface` | `#181815` | — |
| `--surface-2` | `#211F1B` | — |
| `--ink` | `#F3F1EA` | 16.98 `--bg` · 15.74 `--surface` · 14.56 `--surface-2` |
| `--muted` | `#A9A498` | 7.72 `--bg` · 7.16 `--surface` · 6.62 `--surface-2` |
| `--border` | `#2E2C27` | decorativo |
| `--border-strong` | `#6E695E` | 3.51 `--bg` · 3.26 `--surface` · 3.01 `--surface-2` (UI ✓) |
| `--signal` | `#FF6B3D` | 6.78 `--bg` · 6.29 `--surface`; `#0F0F0D` sobre `--signal`: 6.78 ✓ |
| `--signal-ink` | `#FF8B66` | 8.35 `--bg` · 7.74 `--surface` · 7.16 `--surface-2` |
| `--signal-soft` | `#3A1C11` | `--signal-ink` encima: 6.75 ✓ · `--ink` encima: 13.72 ✓ |
| `--flow` | `#2BB3B5` | 7.51 `--bg` |
| `--flow-ink` | `#5CCFD1` | 10.33 `--bg` · 9.57 `--surface` · 8.85 `--surface-2` |
| `--flow-soft` | `#0F3233` | `--flow-ink` encima: 7.41 ✓ · `--ink` encima: 12.19 ✓ |
| `--ok` | `#4CC38A` | 8.66 `--bg` · 7.43 `--surface-2` |
| `--focus` | `#FF8B66` | 8.35 `--bg` |
| `--header` | `rgb(15 15 13 / 0.86)` | — |
| `--grid-dot` | `rgb(243 241 234 / 0.09)` | decorativo |
| `--shadow-hover` | `0 0 0 1px var(--border-strong)` (en oscuro, sin sombra difusa) | — |
| `theme-color` | `#0F0F0D` | — |

#### Panel invertido (`.on-ink`)

Para el bloque de contacto en tema claro: fondo `#15140F`, que aplica localmente los tokens de texto del tema oscuro (`--ink: #F3F1EA` 16.32 ✓, `--muted: #A9A498` 7.42 ✓, `--signal-ink: #FF8B66` 8.02 ✓, `--focus: #FF8B66`, `--border-strong: #6E695E` 3.38 ✓). En tema oscuro, el mismo panel usa `--surface-2` (`#211F1B`) con los tokens oscuros (contrastes de la tabla anterior).

#### Botones

| Variante | Claro | Oscuro | Hover/active |
| --- | --- | --- | --- |
| `.btn--signal` (un único CTA principal por pantalla) | fondo `--signal`, texto `--ink` (5.96) | fondo `--signal`, texto `#0F0F0D` (6.78) | `translateY(-1px)` + `--shadow-hover`; `:active` `translateY(0) scale(0.98)` |
| `.btn--primary` | fondo `--ink`, texto `--bg` (16.78) | fondo `--ink`, texto `--bg` (16.98) | fondo `--signal-ink` con texto `#FFFFFF` (5.99) en claro; fondo `--signal-ink` con texto `#0F0F0D` (8.35) en oscuro |
| `.btn--secondary` | borde 1 px `--border-strong`, texto `--ink`, fondo transparente | igual con tokens oscuros | borde `--ink`, fondo `--surface` |
| `.link` (enlace de texto) | `--ink`, subrayado 1 px `--border-strong`, offset 0.2em | igual | subrayado `--signal-ink` 2 px |

Reglas de color: el estado nunca se comunica solo con color. "Claude" lleva un círculo y la palabra "Claude"; "Codex", un cuadrado y la palabra "Codex"; las puertas de calidad, un rombo y su texto; "CI ✓", el glifo ✓ y el texto. En `@media (forced-colors: active)`, nodos, chips y tarjetas usan `border: 1px solid CanvasText` y los marcadores `background: CanvasText`.

### 4.2 Tipografía

| Familia | Paquete | Uso |
| --- | --- | --- |
| **Inter Variable** | `@fontsource-variable/inter` (ya instalado) | titulares, email grande del contacto, monograma, cuerpo, navegación y botones |
| **JetBrains Mono Variable** | `@fontsource-variable/jetbrains-mono` (ya instalado) | etiquetas, fechas, ID de issue/PR, chips técnicos, metadatos |

Pila de respaldo: `"Inter Variable", Inter, ui-sans-serif, system-ui, sans-serif`. Las fuentes se sirven localmente.

**Carga sin CLS ni empeorar el LCP**

- **Plan B aplicado.** La mediana inicial con Bricolage quedó por encima de la línea base. Se retiraron el paquete, su import y su precarga. En las referencias tipográficas del resto del handoff a Bricolage se aplica Inter Variable. Los titulares usan peso 800 y `letter-spacing: -0.045em`.
- El h1 se divide en dos líneas fijas (`<span class="h1-line">Lluc Bosch</span><span class="h1-line">Ramis<span class="h1-dot" aria-hidden="true">.</span></span>`, cada una `display:block; white-space:nowrap`), con `line-height` fijo en `em`. Así, el cambio de fuente no altera el número de líneas ni la altura (CLS ≈ 0) y el texto pinta con la fuente de respaldo desde el primer frame (`font-display: swap` de fontsource), por lo que el LCP no espera a la fuente.

**Escala** (fluida, `clamp`)

| Rol | Familia / peso | Tamaño | Interlineado | Tracking |
| --- | --- | --- | --- | --- |
| Display (h1) | Inter 800 | `clamp(2.75rem, 1.5rem + 6.8vw, 7.25rem)` → ≈50 px a 390 y 116 px a 1440 | 0.92 | -0.045em |
| h2 de sección | Inter 800 | `clamp(2.125rem, 1.35rem + 3.4vw, 4.25rem)` | 1.0 | -0.045em |
| h3 | Inter 800 | `clamp(1.375rem, 1.1rem + 1vw, 2rem)` | 1.15 | -0.045em |
| h4 | Inter 650 | 1.125rem | 1.3 | -0.01em |
| Lead | Inter 450 | `clamp(1.125rem, 1rem + 0.5vw, 1.375rem)` | 1.5 | 0 |
| Cuerpo | Inter 400 | 1rem | 1.65 | 0 |
| Pequeño | Inter 450 | 0.875rem | 1.5 | 0 |
| Etiqueta mono | JetBrains Mono 500, MAYÚSCULAS | 0.75rem (mín. 12 px) | 1.4 | 0.08em |
| Email del contacto | Inter 650 | `clamp(1.1875rem, 0.25rem + 4.8vw, 4rem)`, `overflow-wrap:anywhere` | 1.05 | -0.02em |

Longitud de línea: máximo `68ch` en párrafos y `52ch` en el lead del hero.

### 4.3 Retícula, espaciado y forma

- **Contenedor** `.shell`: `width: min(100% - 2 * var(--gutter), 76rem)`, centrado. `--gutter`: 20 px (< 48rem), 32 px (≥ 48rem), 40 px (≥ 80rem).
- **Columnas**: 4 en móvil (gap 16 px), 8 desde 48rem (gap 24 px) y 12 desde 64rem (gap 24 px), aplicadas por las rejillas de cada componente.
- **Breakpoints**: `48rem` (768), `64rem` (1024) y `80rem` (1280). Diseño móvil primero; los objetivos de validación son 390 y 1440.
- **Escala de espaciado** (base 4 px): `--space-1` 4 · `--space-2` 8 · `--space-3` 12 · `--space-4` 16 · `--space-5` 24 · `--space-6` 32 · `--space-7` 48 · `--space-8` 64 · `--space-9` 96 · `--space-10` 128.
- **Ritmo vertical de sección**: `padding-block: var(--space-8)` en móvil y `var(--space-10)` desde 64rem. Cabecera de sección → contenido: `--space-7` en móvil y `--space-8` en escritorio.
- **Radios**: `--radius-s` 6 px (chips, etiquetas) · `--radius-m` 10 px (botones, inputs) · `--radius-l` 16 px (tarjetas) · `--radius-xl` 24 px (paneles grandes: flujo de IA, escenario de Nomads, contacto) · `999px` solo en puntos de estado y marcadores circulares.
- **Bordes**: 1 px `--border` para divisores; 1 px `--border-strong` para controles y nodos. Activo: 1.5 px `--signal-ink`.
- **Iconos**: SVG inline de 16/18/20 px, trazo 1.75, `currentColor`, `aria-hidden="true"`. No hay librería de iconos (los actuales ya son SVG inline). Sin emojis.
- **Áreas táctiles**: todo control interactivo mide como mínimo 44×44 px (los enlaces de texto dentro de párrafos quedan exentos, aunque llevan `padding-block: 2px`).

### 4.4 Componentes base (clases a crear en `global.css`)

| Clase | Descripción |
| --- | --- |
| `.section` | `<section>` con `padding-block` de §4.3 y `scroll-margin-top: 5rem` |
| `.section-head` (reemplaza `SectionHeading.astro`, mismo componente actualizado) | Etiqueta mono `NN · Nombre` con un marcador de nodo de 8 px en `--signal` delante, h2 debajo e intro opcional `max-width: 60ch` en `--muted` |
| `.chip` | Mono 0.75rem, `padding: 4px 8px`, `--radius-s`, borde 1 px `--border`; variantes `.chip--claude` (`--signal-soft` + `--signal-ink` + círculo de 6 px), `.chip--codex` (`--flow-soft` + `--flow-ink` + cuadrado de 6 px), `.chip--ok` (texto `--ok` + glifo ✓) y `.chip--rule` (borde `--border-strong` + icono de candado) |
| `.card` | `--surface`, borde 1 px `--border`, `--radius-l`, `padding: var(--space-5)` (móvil) / `var(--space-6)` (≥ 64rem). Hover (solo `@media (hover:hover)`): `translateY(-2px)`, `--shadow-hover`, borde `--border-strong` y una barra superior de 2 px `--signal` que crece con `scaleX(0→1)` desde la izquierda |
| `.node` | Marcador del lenguaje de nodos: círculo (Claude/entrada), cuadrado (Codex) o rombo (puerta de calidad) de 12 px; inactivo: borde `--border-strong` y relleno `--surface`; activo: relleno `--signal` o `--flow` y borde `--signal-ink` o `--flow-ink` |
| `.btn` | `min-height: 48px` (44 en el header), `padding-inline: 20px`, `--radius-m`, Inter 600 a 0.9375rem; icono final que se desplaza `translateX(3px)` al pasar el ratón o tener foco |
| `.ext` | Enlace externo con icono ↗ y texto oculto para lectores de pantalla: " (se abre en una pestaña nueva)" / " (opens in a new tab)" |
| `.sr-only` | Utilidad de Tailwind ya disponible |

---

## 5. Sistema de animación

### 5.1 Principios

1. Toda animación **cuenta algo** (entra contenido, avanza un flujo, cambia un estado) o **responde** a una acción. No hay bucles infinitos, parpadeos ni movimiento ambiental continuo.
2. **El contenido nunca depende de la animación**: el estado final es el estado sin JavaScript, el estado con `prefers-reduced-motion` y el estado que leen los lectores de pantalla.
3. **Solo propiedades de composición**: `transform`, `opacity`, `clip-path`, `stroke-dashoffset` y `background-position` (esta última solo en el foco del hero). Nunca se animan `width`, `height`, `top`, `left`, `margin` ni `padding` (cero CLS por animación).
4. **El LCP no se anima**: el h1, el lead del hero y el retrato aparecen sin transición ni opacidad inicial.
5. Cada secuencia se reproduce **una vez** al entrar en el viewport y ofrece un botón **"Repetir"**.

### 5.2 Tokens (`src/styles/motion.css`)

| Token | Valor | Uso |
| --- | --- | --- |
| `--dur-1` | `120ms` | Color, opacidad de hover, `:active` |
| `--dur-2` | `200ms` | Elevación de tarjetas, icono de botón, subrayados, toggles |
| `--dur-3` | `360ms` | Entrada de elementos (reveal) |
| `--dur-4` | `520ms` | Dibujo de conectores, cortinilla del tema |
| `--step` | `420ms` | Intervalo entre pasos de una secuencia (flujo de agentes, run card) |
| `--stagger` | `60ms` | Desfase entre hermanos en un reveal (máximo 6 escalones = 300 ms) |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Entradas, elevaciones |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Conectores, cortinilla del tema, progreso |
| `--ease-pop` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | "Pop" de un nodo al activarse (`scale(0.85 → 1)`) |
| `--reveal-y` | `14px` | Desplazamiento de entrada |

### 5.3 Inventario: qué se anima, cómo y cuándo

| # | Elemento | Disparador | Animación | Duración / easing | Tecnología |
| --- | --- | --- | --- | --- | --- |
| A1 | Elementos `[data-reveal]` (cabeceras de sección, tarjetas, bloques) | IntersectionObserver compartido, `threshold: 0.15`, `rootMargin: "0px 0px -10% 0px"`, una sola vez | `opacity 0→1`, `translateY(var(--reveal-y)→0)`; hermanos con `data-reveal-delay="1".."6"` → `transition-delay: calc(n * var(--stagger))` mediante selectores de atributo (sin `style` inline, que html-validate rechaza) | `--dur-3` / `--ease-out` | CSS + IO |
| A2 | Run card de la sección de IA (§6.3-C) | IO `threshold: 0.35`, una vez; botón "Repetir" | Secuencia de 5 pasos: en cada uno, el conector anterior se dibuja (`scaleY 0→1`) y el marcador hace pop; el último chip "merge" pasa a `--ok` | `--step` por paso (≈2.1 s en total) | Reproductor de secuencias (§5.4) |
| A3 | Flujo del equipo de agentes (§6.3-B) | IO `threshold: 0.35`, una vez; botón "Repetir el flujo" | La espina se rellena por segmentos; cada nodo se activa con pop y su borde pasa a `--signal-ink` o `--flow-ink`; al final se dibujan los bucles (Reviewer→Developer, QA→Cola) con `clip-path: inset()` de arriba abajo | `--step` × 7 nodos ≈ 2.9 s; bucles `--dur-4` | Reproductor de secuencias |
| A4 | Timeline de la tarea real (§6.3-D) | Cada entrada con A1 y la espina con `animation-timeline: view()` dentro de `@supports (animation-timeline: view())` | Escala vertical de la espina ligada al scroll; sin soporte, espina completa estática | Ligada al scroll | CSS scroll-driven |
| A5 | Capas de arquitectura de Nomads (§6.4) | IO `threshold: 0.35`, una vez; botón "Repetir" | 3 capas entran con desfase y después se dibujan los conectores verticales | `--step` × 3 + `--dur-4` | Reproductor de secuencias |
| A6 | Pull → Transform → Push (Experiencia) | IO, una vez | 3 nodos con sus flechas, que se dibujan en secuencia | `--step` × 3 | Reproductor de secuencias |
| A7 | Barra de progreso de lectura (borde inferior del header, 2 px, `--signal`) | Scroll | `transform: scaleX()` con `animation-timeline: scroll(root)` dentro de `@supports`; sin soporte no se muestra | Ligada al scroll | CSS scroll-driven |
| A8 | Indicador de sección activa en la navegación | IO sobre las secciones, `rootMargin: "-45% 0px -50% 0px"` | El enlace activo recibe `aria-current="location"` y un subrayado de 2 px `--signal` que crece con `scaleX` | `--dur-2` / `--ease-out` | CSS + IO |
| A9 | Cambio de tema | Clic en el botón de tema | Cortinilla circular desde el centro del botón: `document.startViewTransition()` + `animate()` sobre `::view-transition-new(root)` con `clipPath: circle(0 at x y) → circle(r at x y)`, donde `r = Math.hypot(max(x, innerWidth-x), max(y, innerHeight-y))` | `--dur-4` / `--ease-in-out` | View Transitions + WAAPI. Sin soporte: cambio instantáneo |
| A10 | Cambio de idioma (ES↔EN) | Navegación entre documentos | `@view-transition { navigation: auto; }`; el header lleva `view-transition-name: site-header` (se queda fijo) y el resto hace un fundido: salida 160 ms, entrada 220 ms | 160/220 ms / `--ease-out` | Cross-document View Transitions. Sin soporte: navegación normal |
| A11 | Foco del hero | `pointermove` sobre el hero (solo `(hover: hover) and (pointer: fine)`), limitado a 1 actualización por `requestAnimationFrame` | Actualiza `--mx`/`--my` con `element.style.setProperty` en tiempo de ejecución; el fondo es `radial-gradient(420px circle at var(--mx) var(--my), color-mix(in oklab, var(--signal) 12%, transparent), transparent 70%)` sobre la retícula de puntos | Sin transición (sigue al puntero) | JS mínimo |
| A12 | Hover de tarjetas, botones y enlaces | `:hover` / `:focus-visible` | Ver §4.4 | `--dur-2` | CSS |
| A13 | Copiar email (Contacto) | Clic | El icono "copiar" se convierte en ✓ (`clip-path` + `opacity`) y la etiqueta cambia a "Copiado" durante 2 s | `--dur-2` | CSS + JS |
| A14 | 404 | Carga | El conector roto del nodo "404" tiembla una vez (`rotate(-4deg → 3deg → 0)`) | 600 ms, 1 iteración | CSS |
| A15 | Menú móvil | Abrir/cerrar | El panel entra con `clip-path: inset(0 0 100% 0) → inset(0)` y los enlaces con desfase | `--dur-3` | CSS |

**Prohibido**: parallax, scroll hijacking, contadores numéricos animados, texto que rebota o se escribe letra a letra, cursores personalizados, vídeo, WebGL, `canvas`, bucles infinitos y librerías de animación (GSAP, Motion, Lottie, AOS...). Con CSS, View Transitions y WAAPI basta. **No se añade ninguna librería.**

### 5.4 Reproductor de secuencias (único JS de animación)

`src/scripts/sequence.ts` (un solo módulo para A2, A3, A5 y A6):

- Contenedor `[data-sequence]` con `data-sequence-trigger="load|view"` y `data-state="idle|playing|done"`; los hijos son `[data-step]`, en orden del DOM.
- `play()`: pone `data-state="playing"` y añade `.is-on` a cada paso con `setTimeout(i * stepMs)`, donde `stepMs` se lee una vez con `getComputedStyle(el).getPropertyValue('--step')`. Al terminar, `data-state="done"`.
- Botón `[data-sequence-replay]` (`aria-controls` = id del contenedor): quita `.is-on` y vuelve a llamar a `play()`. Durante la reproducción tiene `aria-disabled="true"`.
- Si `document.hidden` cambia a `true` durante la reproducción, salta directamente a `done`.
- **Con movimiento reducido** (`matchMedia('(prefers-reduced-motion: reduce)')`, que también se escucha con `change`): marca todos los pasos `.is-on`, pone `data-state="done"` y oculta los botones de repetir con el atributo `hidden`.
- **Sin JS**: el CSS aplica el estado activo a `[data-step]` cuando `<html>` no tiene la clase `.js` (la clase ya la pone el script inline de `BaseLayout`).

### 5.5 Alternativa completa con `prefers-reduced-motion: reduce`

En `motion.css`, dentro de `@media (prefers-reduced-motion: reduce)`:

- `html { scroll-behavior: auto; }` (anula `scroll-smooth`).
- `[data-reveal]` con `opacity: 1; transform: none; transition: none`.
- `[data-step]` se muestra en estado activo, con todos los conectores dibujados y los bucles visibles.
- Espina del timeline completa y barra de progreso con `display: none`.
- Sin desplazamientos en hover: tarjetas y botones solo cambian color y borde.
- `@view-transition { navigation: none; }` (la regla `auto` va dentro de `@media (prefers-reduced-motion: no-preference)`). El JS del tema no llama a `startViewTransition`.
- Sin foco que sigue al puntero (el listener no se registra) y sin temblor en la 404.
- Red de seguridad: `*, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }` (como ahora).

**Equivalencia**: toda información transmitida por una animación existe como texto estático (orden de los pasos numerado, etiquetas "Claude"/"Codex", "CI ✓", horas en `<time>` y bucles como texto "↩ Cambios pedidos → Developer").

### 5.6 Presupuesto de rendimiento

| Métrica | Presupuesto | Cómo se comprueba |
| --- | --- | --- |
| Lighthouse (ES y EN) | perf ≥ 95, a11y 100, BP 100, SEO 100 | `npm run check:lighthouse` (sin cambios en el script) |
| LCP | ≤ 2500 ms (script) **y** ≤ línea base × 1.05 (la mediana de 3 ejecuciones del bloque 1; el 5 % absorbe el ruido de medida) | Bloque 1 mide la línea base; el cierre mide 3 ejecuciones y anota las medianas |
| CLS | ≤ 0.1 (script); objetivo interno ≤ 0.02 | Lighthouse + traza de QA |
| JS propio (todos los `<script>` de Astro, sin Vercel Analytics) | ≤ 8 KB min+gzip en total | `gzip -c dist/_astro/*.js | wc -c` sobre los chunks de página, anotado en la evidencia |
| CSS total | ≤ 22 KB gzip | igual con `dist/_astro/*.css` |
| Fuentes en la primera carga (latin) | ≤ 3 archivos woff2 y ≤ 180 KB | Pestaña de red de Playwright o Lighthouse "network-requests" |
| Imágenes sobre el pliegue | solo el retrato: `widths={[160, 288, 432]}`, `loading="eager"`, `fetchpriority="high"`, `format="webp"`, `quality={82}` | Lighthouse |
| Resto de imágenes | `loading="lazy"`, `decoding="async"`, con `width`/`height` del componente `Image` de Astro | html-validate + CLS |
| Long tasks | ninguna > 50 ms debida a scripts propios | Traza de rendimiento de QA |

---

## 6. Arquitectura de información y contenido por sección

### 6.0 Estructura de archivos de contenido

- **`src/i18n/copy.ts`** (nuevo): `export const copy = { es: {...}, en: {...} } satisfies Record<"es" | "en", Copy>`, donde `type Copy` se deriva de la versión ES (`type Copy = typeof es`) y se aplica a EN, de modo que si falta una clave en un idioma, `astro check` falla. Todo el texto visible de las tablas de esta sección va aquí. Los componentes reciben `locale` y leen `copy[locale]`. El patrón `t(es, en)` actual desaparece.
- **`src/data/evidence.ts`** (nuevo): enlaces, ID, marcas de tiempo ISO (UTC) y recuentos con `countedAt: "2026-12-11"`. Los componentes formatean las horas en `Europe/Madrid` con `Intl.DateTimeFormat(locale, { timeZone: "Europe/Madrid", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })` en build, y las duraciones se **calculan** a partir de las marcas ISO, no se escriben a mano.

**Recuentos a 2026-12-11** (recontar al implementar con estas consultas exactas):

| Dato | Valor 2026-12-11 | Consulta |
| --- | ---: | --- |
| PR integradas en Nomads | 59 | `gh api -X GET search/issues -f q="repo:lluc898/nomads is:pr is:merged" --jq .total_count` |
| Issues cerradas en Nomads | 57 | `... q="repo:lluc898/nomads is:issue is:closed"` |
| Issues de auditoría cerradas en Nomads | 32 (12 de la auditoría de seguridad y bugs, #43-#54; 20 de la de calidad, #73-#92) | `... q="repo:lluc898/nomads is:issue is:closed label:origen:auditoria"` |
| Bugs encolados por agentes y cerrados (Nomads) | 12 | `... label:origen:bot` (dato interno: no se muestra; sirve para verificar la afirmación "los agentes encolan los bugs que encuentran") |
| PR integradas en este portfolio | 5 | `... q="repo:lluc898/portfolio is:pr is:merged"` (se mostrará el recuento al implementar, que incluirá la PR del rediseño solo cuando esté integrada; no lo adelantes) |

**Marcas de tiempo reales** (de `gh issue view` / `gh pr view`, comprobadas el 2026-12-11):

| Evento | ISO (UTC) | Hora Madrid |
| --- | --- | --- |
| portfolio #4 creada (auditoría pedida por el usuario) | 2026-12-10T14:31:46Z | 10 dic 15:31 |
| portfolio #5 creada (Incorporar Nomads, `origen:auditoria`) | 2026-12-10T14:43:12Z | 15:43 |
| portfolio PR #7 integrada (informe de auditoría) | 2026-12-10T15:07:10Z | 16:07 |
| portfolio PR #8 abierta | 2026-12-10T15:28:48Z | 16:28 |
| portfolio PR #8 integrada (check "Check and build" ✓) | 2026-12-10T15:59:34Z | 16:59 |
| nomads #25 creada por Lluc ("Filtros en resultados de búsqueda", `tipo:mejora`) | 2026-12-08T09:59:48Z | 8 dic 10:59 |
| nomads PR #27 abierta ("Filtros en los resultados de búsqueda (web y API)", con tests) | 2026-12-08T10:07:54Z | 11:07 |
| nomads PR #27 integrada (check "ci" ✓); #25 cerrada | 2026-12-08T10:23:23Z | 11:23 |
| nomads #29 creada por un agente ("Filtros de búsqueda en la app móvil", `origen:bot`) | 2026-12-08T10:25:02Z | 11:25 |
| nomads PR #31 abierta | 2026-12-08T10:50:28Z | 11:50 |
| nomads PR #31 integrada (check "ci" ✓); #29 cerrada | 2026-12-08T10:59:06Z | 11:59 (59 min desde la creación de #25) |

### 6.1 Mapa de la página y navegación

Orden de `/` y `/en` (mismos ID en los dos idiomas). La numeración de los apartados de este documento no coincide con el orden de la página; manda esta tabla.

| # | Sección | `id` | Etiqueta de navegación ES / EN | Detalle |
| --- | --- | --- | --- | --- |
| — | Hero | `inicio` | (marca) | §6.2 |
| 01 | IA y orquestación | `ia` | IA / AI | §6.3 |
| 02 | Experiencia (incluye `#perfil`, `#caso-integraciones` y `#stack` como anclas de sub-bloques) | `experiencia` | Experiencia / Experience | §6.5 |
| 03 | Caso de estudio Nomads | `proyectos` (se mantiene por compatibilidad; dentro, `<article id="nomads">`) | Nomads / Nomads | §6.4 |
| 04 | Contacto | `contacto` | Contacto / Contact | §6.6 |
| — | Footer | — | — | §6.6 |

**Por qué este orden.** El hero presenta primero al Software Engineer (empresa, fecha, sector y stack) y después el diferenciador. La primera sección desarrolla ese diferenciador (IA); la experiencia profesional va justo después para que el recruiter vea pronto el trabajo en Dingus; Nomads muestra un producto real construido con ese sistema y el contacto cierra. Los anclajes antiguos (`#perfil`, `#stack`, `#caso-integraciones`) siguen funcionando. `#futmondo-bot` desaparece (se actualiza el README).

#### Header (`src/components/Header.astro`, reescrito)

- **Estructura**: `<header class="site-header">` sticky, `height: 64px` (móvil) / `72px` (≥ 64rem), fondo `--header` con desenfoque y borde inferior 1 px `--border`. Barra de progreso A7 pegada al borde inferior.
- **Izquierda**: marca (enlace a `#inicio`), con el monograma "LB" (Bricolage 700, 15 px, en un cuadrado de 32 px con `--radius-m` y borde 1.5 px `--ink`, más un punto `--signal` de 6 px en la esquina inferior derecha) y "Lluc Bosch Ramis" desde 40rem. `aria-label`: se mantiene "LB · Lluc Bosch Ramis · Ir al inicio" / "LB · Lluc Bosch Ramis · Go to the top".
- **Centro/derecha (≥ 64rem)**: `<nav aria-label="Navegación principal">` con los 4 enlaces en el orden de §6.1 (IA · Experiencia · Nomads · Contacto), Inter 500 a 0.9375rem, con el indicador A8.
- **Derecha (siempre)**:
  1. Botón "CV" (≥ 48rem): `.btn--secondary` compacto (alto 44), texto "CV" con icono de descarga, `href="/cv-lluc-bosch-ramis.pdf" download`, `aria-label` "Descargar CV" / "Download CV".
  2. **Selector de idioma**: control segmentado `ES | EN` de 44 px de alto. El idioma actual es un `<span aria-current="true">` con fondo `--ink` y texto `--bg`. El otro es un `<a>` con `hreflang`, `lang`, `aria-label` "View this page in English" / "Ver esta página en español" (los mismos que ahora, porque los tests y los lectores de pantalla los usan) y la misma lógica de conservar el `hash` (`data-language-link`, `data-language-path`).
  3. **Botón de tema**: icono sol/luna de 44×44, `aria-label` dinámico "Activar modo oscuro" / "Activar modo claro" (EN "Enable dark mode" / "Enable light mode"), que conserva `localStorage("theme")`, con la animación A9. Nuevo: si no hay preferencia guardada, escucha `matchMedia('(prefers-color-scheme: dark)').change`.
  4. **Botón de menú** (< 64rem): `aria-controls="mobile-menu"`, `aria-expanded`, texto visible "Menú" / "Menu".
- **Menú móvil**: panel a ancho completo bajo el header, `hidden` cuando está cerrado, con A15. Contiene los 4 enlaces numerados (Bricolage 600, 1.5rem, 56 px de alto), un separador y "Descargar CV" + "lluc.bosch@gmail.com". Se cierra al pulsar un enlace (comportamiento actual), con `Escape` (y el foco vuelve al botón Menú) y al pasar a ≥ 64rem.

### 6.2 Hero (`#inicio`): "quién y qué en 10 segundos"

Regla de redacción en toda la web: **Lluc es el sujeto y los agentes son el medio** ("diseño y opero equipos de agentes", no "los agentes construyen").

**Composición a 1440×900** (contenedor de 1216 px, 12 columnas):
- Columnas 1-8:
  1. Etiqueta mono "SOFTWARE ENGINEER · ESPAÑA" con un punto `--signal` de 8 px delante.
  2. h1 en dos líneas (§4.2): "Lluc Bosch" / "Ramis" + punto en `--signal`.
  3. Lead (`max-width: 52ch`).
  4. CTA: `.btn--signal` ("Ver cómo trabajo con IA") + `.btn--primary` ("Descargar CV"). Los dos son botones sólidos del mismo tamaño (48 px de alto), de modo que el CV es igual de visible. Debajo, el enlace de texto "Ver experiencia ↓" (→ `#experiencia`).
  5. Fila de enlaces de texto: email · LinkedIn ↗ · GitHub ↗.
- Columnas 9-12: **tarjeta del retrato** en formato 4:5 (≈ 288×360 px; `--radius-xl`, fondo `#FFFFFF` en ambos temas, borde 1 px `--border`, `object-fit: cover; object-position: 50% 22%`), con un marcador de nodo `--signal` de 12 px en la esquina superior derecha y, en la base, un chip mono "Dingus · 07/2022 — hoy" / "Dingus · 07/2022 — present". El retrato es `eager` + `fetchpriority="high"` con `widths={[160, 288, 432, 576]}` y `sizes="(min-width: 64rem) 18rem, 72px"`.
- Debajo, a 12 columnas: **franja de pruebas** de 4 celdas separadas por bordes de 1 px.
- Fondo: retícula de puntos `--grid-dot` de 24 px con máscara radial que se desvanece hacia los bordes, más el foco A11.
- Alturas de referencia: header 72, padding superior 64, etiqueta 24, h1 ≈ 214, lead ≈ 130, CTA 48 + enlace 32, enlaces 44. El bloque principal termina hacia los 760 px y la franja de pruebas empieza dentro de los 900 px del viewport.

**Composición a 390×844** (una columna): retrato de 72×72 (`--radius-l`, mismo recorte) con la etiqueta a su derecha → h1 (≈50 px, 2 líneas) → lead → CTA apilados a ancho completo (48 px de alto, gap 12) → "Ver experiencia ↓" → fila de enlaces (en dos líneas si hace falta) → franja de pruebas en 2×2. Comprobación: el h1, el lead, el retrato y el botón "Descargar CV" quedan dentro de los primeros 844 px.

**Contenido**

| Clave | ES | EN |
| --- | --- | --- |
| `hero.eyebrow` | Software Engineer · España | Software Engineer · Spain |
| `hero.title` | Lluc Bosch / Ramis. | Lluc Bosch / Ramis. |
| `hero.lead` | Soy Software Engineer en Dingus desde 07/2022: desarrollo y evoluciono producto web para el sector hotelero con Python, Django, Flask, React y JavaScript, del backend al frontend. Además, diseño y opero equipos de agentes de IA que planifican, implementan, revisan y despliegan software con CI obligatoria. | I've been a Software Engineer at Dingus since 07/2022, building and evolving web products for the hospitality industry with Python, Django, Flask, React and JavaScript, from backend to frontend. I also design and run teams of AI agents that plan, implement, review and ship software behind required CI. |
| `hero.ctaPrimary` (→ `#ia`, `.btn--signal`) | Ver cómo trabajo con IA | See how I work with AI |
| `hero.ctaCv` (→ `/cv-lluc-bosch-ramis.pdf`, `download`, `.btn--primary`) | Descargar CV | Download CV |
| `hero.ctaExperience` (→ `#experiencia`, enlace de texto) | Ver experiencia ↓ | See experience ↓ |
| `hero.links` | lluc.bosch@gmail.com (`mailto:`) · LinkedIn ↗ · GitHub ↗ | igual |
| `hero.portraitAlt` | Retrato de Lluc Bosch Ramis | Portrait of Lluc Bosch Ramis |

Fuentes del lead: empresa y fecha en `CODEX.md §7` y `PortfolioPage.astro:151`; stack en `PortfolioPage.astro:196` y en el CV (`cv/lluc-bosch-ramis.html`, experiencia en Dingus); agentes en el brief §4.

**Franja de pruebas** (`<dl class="proof">`; cada celda es `<div><dt>` mono + `<dd>` Inter 600 + línea secundaria `--muted`):

| dt ES / EN | dd ES / EN | Secundaria ES / EN | Fuente |
| --- | --- | --- | --- |
| Experiencia / Experience | Software Engineer · Dingus | 07/2022 — hoy / 07/2022 — present | `CODEX.md §7`, `PortfolioPage.astro:151` |
| Sector / Industry | Tecnología hotelera / Hospitality tech | Booking · GIATA | `PortfolioPage.astro:124` |
| IA / AI | Claude Code + Codex | Agentes, skills y loops / Agents, skills and loops | Brief §4, `CODEX.md §9` |
| Proyecto / Project | Nomads · web + app | Next.js · Expo · PostgreSQL | README de Nomads ("Tecnologías") |

**Aceptación (hero)**
- [ ] A 390×844 y a 1440×900 (ES y EN, claro y oscuro), el h1, el retrato, el lead y "Descargar CV" están en el primer viewport (`toBeInViewport()`).
- [ ] El h1 se pinta sin transición ni opacidad inicial; el retrato es `eager` + `fetchpriority="high"`.
- [ ] Solo hay un `.btn--signal` en el primer viewport, y "Descargar CV" es un botón sólido del mismo tamaño.
- [ ] El lead empieza por el puesto en Dingus y nombra los agentes después.
- [ ] La franja de pruebas no muestra ninguna cifra de PR ni de issues.
- [ ] No hay scroll horizontal a 320, 390, 768, 1024 y 1440 px.

### 6.3 IA y orquestación (`#ia`): el diferenciador

`<section id="ia" aria-labelledby="ai-title">`. Cabecera:

| Clave | ES | EN |
| --- | --- | --- |
| `ai.label` | 01 · IA y orquestación | 01 · AI & orchestration |
| `ai.title` (h2) | Equipos de agentes de IA, con ingeniería alrededor. | Teams of AI agents, wrapped in engineering. |
| `ai.intro` | Uso Claude Code a diario y Codex en paralelo. En Dingus desarrollo con asistencia de IA mediante Claude CLI desde terminal, con agentes, skills, ciclos de revisión, controles de seguridad y pruebas. Además, configuro y opero equipos de agentes sobre Orca y OpenClaw: diseño sus roles, sus reglas y sus puertas de calidad, y escribo mis propias skills y agentes. | I use Claude Code every day and Codex alongside it. At Dingus I do AI-assisted development with Claude CLI from the terminal, using agents, skills, review cycles, security checks and tests. I also configure and run teams of agents on Orca and OpenClaw: I design their roles, rules and quality gates, and I write my own skills and agents. |

Fuente de la frase sobre Dingus: el CV (`cv/lluc-bosch-ramis.html`, experiencia en Dingus) dice literalmente "Desarrollo asistido por IA con Claude CLI desde terminal mediante agentes, skills, ciclos de revisión, controles de seguridad y pruebas". **No** se afirma que se use Claude Code en Dingus, porque el CV no lo dice.

La sección tiene 6 sub-bloques (A-F), cada uno con un h3.

#### A. Qué hago yo y qué hacen los agentes

Dos columnas desde 48rem (apiladas en móvil), cada una en una `.card` con una etiqueta mono y una lista. **Solo este contenido**, sin añadir nada:

| | ES | EN |
| --- | --- | --- |
| h3 | Qué hago yo / qué hacen los agentes | What I do / what the agents do |
| Etiqueta columna 1 | YO | ME |
| Lista columna 1 | Diseño y configuro el equipo de agentes: sus roles, sus reglas y sus puertas de calidad (CI, revisión y QA) · Escribo skills y agentes propios · Configuro y opero los equipos sobre Orca y OpenClaw | I design and configure the agent team: its roles, rules and quality gates (CI, review and QA) · I write my own skills and agents · I configure and run the teams on Orca and OpenClaw |
| Etiqueta columna 2 | LOS AGENTES | THE AGENTS |
| Lista columna 2 | Ejecutan el flujo de forma autónoma: planifican, implementan, revisan, prueban, integran y despliegan · Encolan los bugs que encuentran · Las auditorías generan sus issues y se resuelven, cada una en su PR | Run the flow autonomously: they plan, implement, review, test, merge and deploy · Queue the bugs they find · Audits create their own issues, each resolved in its own PR |

Fuente: brief §4 ("flujo autónomo plan → implementación → revisión → QA → merge → despliegue", "monta y opera", skills y agentes propios). No se atribuye a Lluc ninguna decisión de arquitectura de Nomads.

#### B. Diagrama animado del equipo

Layout ≥ 64rem: columnas 1-5 fijas (`position: sticky; top: 6rem`) con el texto y columnas 6-12 con el flujo dentro de un panel `--surface`, `--radius-xl` y padding 32. En móvil, todo en una columna con el texto encima.

Columna de texto:

| Clave | ES | EN |
| --- | --- | --- |
| `ai.flow.title` (h3) | Cómo trabaja el equipo que configuro | How the team I configure works |
| `ai.flow.body` | En Orca configuro equipos con Tech Lead, Developer, Reviewer y QA, usando modelos de Claude y Codex. La revisión y la QA se hacen entre agentes en la plataforma de orquestación; en GitHub queda la traza pública: issue, PR, CI obligatoria y merge. | In Orca I configure teams with Tech Lead, Developer, Reviewer and QA roles, using Claude and Codex models. Agents review and run QA within the orchestration platform; GitHub keeps the public trail: issue, PR, required CI and merge. |
| `ai.flow.legend` | ● Claude · ■ Codex · ◆ Puerta de calidad | ● Claude · ■ Codex · ◆ Quality gate |
| `ai.flow.rules.title` | Reglas del equipo | Team rules |
| `ai.flow.rules` (chips `.chip--rule`) | Nunca secretos · Nunca force push · Fuentes citadas · Solo se integra por PR | Never secrets · Never force-push · Sources cited · Changes land only via PR |
| `ai.flow.replay` | Repetir el flujo | Replay the flow |

Flujo (`<ol id="agent-flow" class="flow" data-sequence data-sequence-trigger="view">`, 7 `<li data-step>`; cada nodo lleva número mono, nombre en h4, chip de familia y una línea de rol):

| # | Nodo (h4) | Tipo / chip | ES | EN |
| --- | --- | --- | --- | --- |
| 01 | Cola / Queue | entrada (círculo neutro) · chip "GitHub Issues" | Issues con prioridades: tareas, hallazgos de auditorías y bugs que encuentran los propios agentes. Las automatizaciones programadas comprueban antes si hay trabajo. | Prioritised issues: tasks, audit findings and bugs the agents find themselves. Scheduled automations check first whether there is work to do. |
| 02 | Tech Lead | Claude | Planifica la tarea y coordina al equipo. | Plans the task and coordinates the team. |
| 03 | Developer | Codex | Implementa en una rama aislada y abre la PR. | Implements on an isolated branch and opens the PR. |
| 04 | Reviewer | Claude | La revisión entre agentes ocurre en la plataforma de orquestación; GitHub conserva el registro de la PR. `↩ Cambios pedidos → Developer` | Agent review happens in the orchestration platform; GitHub keeps the PR record. `↩ Changes requested → Developer` |
| 05 | QA | Codex | La QA entre agentes ocurre en la plataforma de orquestación; en GitHub quedan la PR y sus resultados de CI. `↩ Bugs encontrados → Cola` | Agent QA happens in the orchestration platform; GitHub keeps the PR and its CI results. `↩ Bugs found → Queue` |
| 06 | CI obligatoria / Required CI | puerta (rombo) | main protegida: solo entra lo que pasa la CI en una PR. | Protected main: only what passes CI in a PR gets in. |
| 07 | Merge y despliegue / Merge & deploy | salida (círculo `--ok`) · chip "✓" | Merge a main y despliegue automático. | Merge to main and automatic deployment. |

Geometría del flujo (independiente del alto del contenido, sin coordenadas SVG):
- `.flow` es un grid de columnas `[2.5rem] [minmax(0,1fr)]` en móvil y `[2.5rem] [minmax(0,1fr)] [1.25rem] [1.25rem]` desde 48rem.
- **Espina**: pseudo-elemento en la columna 1, a 1.5 px, `--border-strong`. Su relleno activo es un segundo elemento con `transform-origin: top`, `scaleY` por pasos (cada `.is-on` incrementa una custom property mediante un selector `:has()`; si no hay soporte de `:has()`, el relleno salta al final con `data-state="done"`).
- **Bucles** (≥ 48rem): `<span class="flow-loop flow-loop--review" aria-hidden="true">` con `grid-row: 3 / 5; grid-column: 3` y `<span class="flow-loop flow-loop--qa">` con `grid-row: 1 / 6; grid-column: 4`. Ambos con `border: 1.5px solid` (y `border-left: 0`) y `border-radius: 0 12px 12px 0`; color `--signal-ink` para el de revisión y `--flow-ink` para el de QA; con flecha CSS en el extremo superior. Se revelan con `clip-path: inset(0 0 100% 0) → inset(0)` al final de la secuencia.
- En móvil, los bucles solo aparecen como la línea de texto `↩ …` dentro del nodo, que siempre es visible en todos los anchos.

#### C. Ejecución real en este portfolio (run card, trasladada desde el hero)

Layout ≥ 64rem: texto a 5 columnas y run card a 7. En móvil, apilados.

| Clave | ES | EN |
| --- | --- | --- |
| `ai.meta.title` (h3) | Esta web también la mantengo con este equipo | I maintain this site with this team too |
| `ai.meta.body` | La revisión y la QA se hacen entre agentes en la plataforma de orquestación. En GitHub queda la traza pública de cada cambio: issue, PR, CI obligatoria y merge. | Agent review and QA happen in the orchestration platform. GitHub keeps the public trail for each change: issue, PR, required CI and merge. |
| `ai.meta.links` | PR del portfolio ↗ · PR de Nomads ↗ · Workflow de CI de este portfolio ↗ | Portfolio PRs ↗ · Nomads PRs ↗ · This portfolio's CI workflow ↗ |

Enlaces: `https://github.com/lluc898/portfolio/pulls?q=is%3Apr+is%3Amerged`, `https://github.com/lluc898/nomads/pulls?q=is%3Apr+is%3Amerged` y `https://github.com/lluc898/portfolio/blob/main/.github/workflows/ci.yml` (este último ya es obligatorio en `check-links`).

**Run card** (`<div class="card run-card" aria-labelledby="run-title" data-sequence data-sequence-trigger="view">` con `--radius-xl`; secuencia A2):
- Cabecera: etiqueta mono `<p id="run-title">` "EJECUCIÓN REAL · ESTE PORTFOLIO" / "REAL RUN · THIS PORTFOLIO".
- Lista `<ol>` de 5 pasos `[data-step]`, cada uno con un marcador de nodo, `<time datetime>` mono, una línea de título y un enlace al recurso:

| Paso | Hora | ES | EN | Enlace |
| --- | --- | --- | --- | --- |
| 1 | 10 dic 15:31 | Issue #4 · Pido una auditoría del portfolio | Issue #4 · I request a portfolio audit | `https://github.com/lluc898/portfolio/issues/4` |
| 2 | 15:43 | Issue #5 · La auditoría encola "Incorporar Nomads" | Issue #5 · The audit queues "Add Nomads" | `.../portfolio/issues/5` |
| 3 | 16:07 | PR #7 · Informe con review-portfolio | PR #7 · Report with review-portfolio | `.../portfolio/pull/7` |
| 4 | 16:28 | PR #8 · Implementación · CI ✓ | PR #8 · Implementation · CI ✓ | `.../portfolio/pull/8` |
| 5 | 16:59 | Merge a main → producción | Merged to main → production | (sin enlace; el de la PR #8 ya está en el paso 4) |

- Pie: botón `[data-sequence-replay]` "Repetir" / "Replay" (icono ↻, 44 px).

#### D. Timeline de una tarea real: issue → PR → merge (Nomads)

Layout ≥ 64rem: columnas 1-5 con la tarjeta resumen (sticky) y columnas 6-12 con el timeline. En móvil, la tarjeta resumen va encima.

| Clave | ES | EN |
| --- | --- | --- |
| `ai.task.title` (h3) | Una tarea real | One real task |
| `ai.task.summary` | Los agentes revisan y hacen QA en la plataforma de orquestación; GitHub deja la traza pública: issue, PR, CI obligatoria y merge. | Agents review and run QA on the orchestration platform; GitHub keeps the public trail: issue, PR, required CI and merge. |
| `ai.task.stat` (calculado de `evidence.ts`; texto pequeño `--muted`, dato secundario) | {59} min de la issue #25 al merge en la app móvil | {59} min from issue #25 to the mobile merge |

Timeline (`<ol class="timeline">`, entradas con `[data-reveal]` y espina A4):

| Hora (8 dic) | ES | EN | Enlace |
| --- | --- | --- | --- |
| 10:59 | **Issue #25** · Pido filtros por precio, integrantes, plazas y viajes expirados. | **Issue #25** · I ask for filters by price, members, seats and expired trips. | `https://github.com/lluc898/nomads/issues/25` |
| 11:07 | **PR #27** · Filtros en la web y la API, con pruebas. | **PR #27** · Filters in the web app and API, with tests. | `.../nomads/pull/27` |
| 11:23 | **CI ✓ · Merge** · La PR #27 entra en main. | **CI ✓ · Merge** · PR #27 lands in main. | (sin enlace) |
| 11:25 | **Issue #29** · Un agente encola los mismos filtros para la app móvil (`origen:bot`). | **Issue #29** · An agent queues the same filters for the mobile app (`origen:bot`). | `.../nomads/issues/29` |
| 11:50 | **PR #31** · Filtros en la app móvil; QA en dispositivo pendiente según la PR. | **PR #31** · Filters in the mobile app; device QA pending per the PR. | `.../nomads/pull/31` |
| 11:59 | **CI ✓ · Merge** · Web, API y app con filtros. | **CI ✓ · Merge** · Web, API and app with filters. | (sin enlace) |

Fuente de las afirmaciones: cuerpo de la issue #25 (autor `lluc898`), etiquetas de #29 (`origen:bot`, "Qué: … la app Expo no los ofrece"), archivos de la PR #27 (incluye `apps/web/test/api/trip-filters.test.ts` y `packages/shared/src/trip-filters.test.ts`) y el check "ci" ✓ de las PR #27 y #31. No copies los cuerpos de las PR.

#### E. Tarjetas de capacidades

Grid de 6 `.card`: 3 columnas desde 64rem, 2 desde 48rem y 1 en móvil, con reveal escalonado. Cada tarjeta lleva etiqueta mono, h3 y una lista de 3-5 puntos.

| # | Etiqueta / h3 ES | Puntos ES | Etiqueta / h3 EN | Puntos EN |
| --- | --- | --- | --- | --- |
| 1 | USO DIARIO · Claude Code | Agentes y subagentes con responsabilidades definidas · Skills propias reutilizables · Loops y tareas recurrentes · Hooks y MCP · Worktrees aislados por tarea · Gestión de contexto y permisos | DAILY DRIVER · Claude Code | Agents and subagents with defined responsibilities · My own reusable skills · Loops and recurring tasks · Hooks and MCP · Isolated worktrees per task · Context and permission management |
| 2 | EN PARALELO · Codex | Trabajo en paralelo a Claude · Niveles de razonamiento según la tarea · Cuándo usar cada uno: modelos más potentes para coordinar y revisar; modelos de código para implementar y hacer QA | IN PARALLEL · Codex | Runs alongside Claude · Reasoning levels matched to the task · When to use each: stronger models to coordinate and review; coding models to implement and run QA |
| 3 | CRITERIO · Elegir modelo por tarea | Elijo según calidad, coste, velocidad y contexto, entre las familias Claude (Opus, Sonnet, Haiku, Fable) y GPT en Codex · El revisor es de una familia distinta a la del desarrollador | JUDGEMENT · Picking the model for the task | I choose by quality, cost, speed and context, across the Claude families (Opus, Sonnet, Haiku, Fable) and GPT in Codex · The reviewer comes from a different family than the developer |
| 4 | SISTEMAS · Orquestación multiagente | Configuro y opero equipos de agentes sobre Orca y OpenClaw · Orca es una plataforma de orquestación de agentes · Cola de tareas en GitHub Issues con prioridades · Flujo plan → implementación → revisión → QA → merge → despliegue | SYSTEMS · Multi-agent orchestration | I configure and run agent teams on Orca and OpenClaw · Orca is an agent orchestration platform · Task queue in prioritised GitHub Issues · Plan → implement → review → QA → merge → deploy flow |
| 5 | CONTROL · Calidad y seguridad | CI obligatoria · main protegida e integración solo por PR · Revisión y QA como puertas antes del merge · Nunca secretos, nunca force push, fuentes citadas | CONTROL · Quality and safety | Required CI · Protected main, changes only via PR · Review and QA as gates before merge · Never secrets, never force-push, sources cited |
| 6 | AUTOMATIZACIÓN · Trabajo que se encola solo | Automatizaciones programadas que comprueban antes si hay trabajo · Auditorías que generan y resuelven sus propias issues · Los agentes encolan los bugs que encuentran | AUTOMATION · Work that queues itself | Scheduled automations that check first whether there is work · Audits that create and resolve their own issues · Agents queue the bugs they find |

Fuente: brief §4. Las familias de modelos aparecen solo en la tarjeta 3, en una línea y sin cifras.

#### F. Skills y agentes propios (ejemplo real)

Layout ≥ 64rem: ficha a 7 columnas y lista a 5. En móvil, apiladas.

| Clave | ES | EN |
| --- | --- | --- |
| `ai.skills.title` (h3) | Skills y agentes propios | My own skills and agents |
| `ai.skills.intro` | Escribo como skills y agentes versionados las instrucciones que reutilizo. Este rediseño lo planificó uno y lo revisó otro. | I write the instructions I reuse as versioned skills and agents. This redesign was planned by one and reviewed by another. |

**Ficha** (`<figure>` con `<figcaption>`, panel `--surface-2`, `--radius-l`, texto mono de 0.8125rem; las líneas aparecen con reveal escalonado de `--stagger`). Contenido extraído de `skills/user/review-portfolio/SKILL.md`:

```
skill         review-portfolio
propósito     Audita portfolios desde la perspectiva de recruiter,
              hiring manager y UX/UI.
método        Problema → Solución → Decisiones → Resultado
evidencia     OBSERVADO · INFERIDO · RECOMENDADO
regla         No inventar datos.
usada en      Auditoría de este portfolio (dic. 2026) ↗
```
EN: `purpose Audits portfolios from a recruiter, hiring manager and UX/UI perspective.` · `method Problem → Solution → Decisions → Result` · `evidence OBSERVED · INFERRED · RECOMMENDED` · `rule Never invent data.` · `used in Audit of this portfolio (Dec 2026) ↗`. El enlace apunta a `https://github.com/lluc898/portfolio/blob/main/docs/audits/2026-12-auditoria-portfolio.md`. El figcaption dice: "Extracto de la skill review-portfolio" / "Excerpt from the review-portfolio skill". (La línea "regla" cita la skill y no es un chip de la web, así que se mantiene tal cual.)

**Lista** (`<ul>`, cada `<li>` con un nombre o descripción, el tipo en chip y una línea). **No se muestra en la web el nombre de la skill de selección técnica**:

| Nombre visible | Tipo | ES | EN |
| --- | --- | --- | --- |
| Selección técnica / Technical hiring (sin nombre de archivo) | skill + agente | Una skill de selección técnica que evalúa ofertas y candidatos con criterios basados en evidencia. | A technical-hiring skill that evaluates roles and candidates against evidence-based criteria. |
| `senior-product-designer` | agente | Revisa UI/UX y entrega un plan de implementación para el agente de desarrollo; preparó el plan de este rediseño. | Reviews UI/UX and hands a build plan to the developer agent; it prepared the plan for this redesign. |
| `improve-ui` | skill (adaptada) | Flujo de revisión de interfaces adaptado de skills open source (ibelick/ui-skills y microsoft/skills). | Interface review workflow adapted from open-source skills (ibelick/ui-skills and microsoft/skills). |

No se enlaza `lluc898/codex-agents-skills` (decisión del Tech Lead).

**Cierre de la sección**: una línea en `--muted`: "Sin benchmarks ni promesas: lo que ves aquí está en GitHub." / "No benchmarks, no promises: what you see here is on GitHub.", seguida de "Ver mi experiencia →" / "See my experience →" (`#experiencia`).

**Aceptación (IA)**
- [ ] El bloque A existe y solo contiene las dos listas de la tabla.
- [ ] Ningún texto de la web contiene "validación humana", "respondo del resultado", "24/7", "sin gasto" ni "recluiter" (ni sus traducciones).
- [ ] El flujo tiene 7 nodos en orden, con "Claude"/"Codex" como texto visible y no solo como color.
- [ ] Con movimiento permitido, `#agent-flow` llega a `data-state="done"` en ≤ 4 s después de entrar en el viewport; "Repetir el flujo" lo reproduce otra vez. La run card hace lo mismo en ≤ 3 s.
- [ ] Todas las horas del timeline y de la run card son `<time datetime="…Z">` en hora de Madrid, y la duración se calcula en build.
- [ ] Todos los enlaces externos tienen `target="_blank" rel="noopener noreferrer"` y el texto oculto de pestaña nueva.
- [ ] La sección no contiene IP, puertos, rutas internas, nombres de servidor ni nombres de scripts internos.
- [ ] Ninguna cifra que no esté en `evidence.ts`.

### 6.4 Caso de estudio Nomads (`#proyectos` → `<article id="nomads">`)

Se muestra **después** de Experiencia (§6.1). Los agentes solo aparecen en el callout "Cómo lo construyo".

| Clave | ES | EN |
| --- | --- | --- |
| `nomads.label` | 03 · Caso de estudio | 03 · Case study |
| `nomads.title` (h2) | Nomads: producto web y móvil (proyecto personal) | Nomads: a web and mobile product (personal project) |
| `nomads.chips` | En evolución · ViajerosHub | In progress · ViajerosHub |
| `nomads.lead` | Reutiliza literalmente el texto de `PortfolioPage.astro:241` (ES) y `:242` (EN), incluido el enlace "Qué es ViajerosHub · README". | ídem |
| `nomads.ctaRepo` (`.btn--primary`) | Ver repositorio y README | View repository and README |
| `nomads.ctaDemo` (`.btn--secondary`) | Abrir demo de pruebas | Open test demo |
| `nomads.demoNotice` (justo debajo de los CTA, con icono de información y `--muted`) | Entorno de pruebas compartido del proyecto; no es una demo aislada ni un servicio de producción. | A shared project test environment; it is not an isolated demo or a production service. |

**Escenario de dispositivos** (`<figure>`, panel `--surface-2`, `--radius-xl`):
- Captura de escritorio dentro de un marco de navegador CSS (barra de 28 px con 3 puntos `--border-strong`) de `src/assets/projects/nomads-home.webp`, idéntica a `docs/images/home-desktop.webp` de Nomads.
- Superpuesta abajo a la derecha (≥ 48rem; en móvil va debajo, centrada a 60 % de ancho), un marco de teléfono CSS (`--radius-xl`, borde 6 px `--ink`) con **nuevo asset** `src/assets/projects/nomads-home-mobile.webp`, copiado sin modificar de `lluc898/nomads@c9fbd89:docs/images/home-mobile.webp` (25 934 bytes).
- Animación: reveal A1; el teléfono entra con `--reveal-y` × 2 y 1 escalón de retraso.
- Alt ES/EN: "Portada de Nomads (ViajerosHub) con el buscador de viajes" / "Nomads (ViajerosHub) homepage with travel search" (existente) y "Portada de Nomads en una pantalla móvil de 390 px" / "Nomads homepage on a 390 px mobile screen".
- Figcaption: "Capturas del entorno de pruebas público" / "Screenshots from the public test environment".
- `Image` con `widths={[560, 840, 1120, 1440]}` y `sizes="(min-width: 64rem) 46rem, 100vw"` (escritorio), y `widths={[180, 270, 360]}` y `sizes="(min-width: 48rem) 12rem, 60vw"` (móvil).

**Problema y producto** (2 columnas desde 64rem):

| h3 ES / EN | Contenido ES | Contenido EN |
| --- | --- | --- |
| El problema / The problem | Frase literal del README ("Qué es ViajerosHub"): "Está pensada para quienes buscan compañeros para una ruta y quieren organizar fechas, presupuesto, plazas y enlaces de reserva en un mismo viaje." | Translation of the same README sentence: "It is designed for people looking for companions for a route who want to organise dates, budget, seats and booking links in a single trip." |
| El producto / The product | Lista (fuente: README, "Funcionalidades"): Búsqueda por origen, destino y fechas exactas o mes flexible, con filtros de presupuesto y plazas · Viajes públicos o privados; en los privados se solicita unirse y el creador acepta o rechaza · Chat y notificaciones en tiempo real (SSE) y notificaciones push en la app · Inicio de sesión con Google en web y móvil · Interfaz en 8 idiomas · No vende billetes ni procesa pagos: enlaza a proveedores externos | Search by origin, destination and exact dates or flexible month, with budget and seat filters · Public or private trips; for private ones people request to join and the creator accepts or declines · Real-time chat and notifications (SSE), plus push notifications in the app · Google sign-in on web and mobile · Interface in 8 languages · It doesn't sell tickets or process payments: it links to external providers |

**Arquitectura** (h3 "Arquitectura: un monorepo para web y móvil" / "Architecture: one monorepo for web and mobile"):
- Párrafo: reutiliza `PortfolioPage.astro:278` / `:279`.
- **Diagrama por capas** (`<figure id="nomads-arch" data-sequence data-sequence-trigger="view">`, A5). Tres filas `[data-step]`, cada una con una etiqueta mono a la izquierda y nodos `.card` compactos:
  - CLIENTES / CLIENTS: `apps/web` (Next.js: web y API) · `apps/mobile` (Expo / React Native) · `apps/e2e` (Playwright).
  - PAQUETES / PACKAGES: `packages/api-client` (cliente HTTP tipado / typed HTTP client) · `packages/ui` (tokens compartidos / shared tokens).
  - BASE: `packages/shared` (Zod, i18n y lógica / Zod, i18n and logic) · `packages/database` (Drizzle + PostgreSQL).
  - Cada nodo lleva una línea "usa →" / "uses →" con sus dependencias, copiadas del diagrama mermaid del README: web → database, shared · mobile → api-client, shared, ui · api-client → shared · database → shared · e2e → web.
  - Conectores verticales decorativos (`aria-hidden`) entre filas.
  - Botón "Repetir" / "Replay".
  - Figcaption: "Fuente: diagrama de arquitectura del README de Nomads ↗" / "Source: Nomads README architecture diagram ↗" (`https://github.com/lluc898/nomads#arquitectura`).
- Dos tarjetas de detalle: "Validación en los límites de la API" (reutiliza `:285-291`, con el enlace a la PR #106) y "Comprobaciones antes y después del despliegue" (reutiliza `:295-301`, con los enlaces al README y a la PR #114).

**Calidad** (h3 "Calidad verificable" / "Verifiable quality"). Se priorizan las comprobaciones de CI y las auditorías; no hay tiles de totales.

| Tile | ES | EN | Enlace |
| --- | --- | --- | --- |
| **CI en cada PR** (lista de 5 chips mono: format · lint · typecheck · test · build) | GitHub Actions ejecuta estas comprobaciones en cada pull request hacia main; las pruebas E2E de solo lectura se ejecutan tras cada despliegue al entorno de pruebas. | GitHub Actions runs these checks on every pull request to main; read-only E2E tests run after every deployment to the test environment. | `https://github.com/lluc898/nomads/actions/workflows/ci.yml` y PR #114 |
| **{auditIssuesClosed}** (Bricolage 700 a 3rem; cifra verificada, 32 a 2026-12-11) | issues de dos auditorías (seguridad y calidad), cerradas cada una con su PR | issues from two audits (security and quality), each closed with its own PR | `https://github.com/lluc898/nomads/tree/main/docs/audits` |

Línea pequeña mono `--muted` debajo de los tiles: "{mergedPrs} PR integradas · {closedIssues} issues cerradas · recuento en GitHub a {countedAt}" / "{mergedPrs} merged PRs · {closedIssues} closed issues · counted on GitHub on {countedAt}", con enlace a la lista de PR integradas.

Chips de stack: reutiliza la lista de `PortfolioPage.astro:314-323`.

**Cómo lo construyo** (callout con borde izquierdo `--signal-ink`; es el único lugar del caso donde aparecen los agentes): "Mantengo Nomads con el equipo de agentes que describo en la sección de IA: Tech Lead, Developer, Reviewer y QA trabajando sobre issues y PR públicas." / "I maintain Nomads with the agent team described in the AI section: Tech Lead, Developer, Reviewer and QA working on public issues and PRs." + enlace "Ver cómo trabaja el equipo ↑" / "See how the team works ↑" (`#ia`).

**Cierre discreto**: enlace de texto `--muted`, "Más proyectos en GitHub ↗" / "More projects on GitHub ↗" → `https://github.com/lluc898`. Es la única referencia a otros proyectos.

**Aceptación (Nomads)**
- [ ] `#proyectos` contiene exactamente un `<article>` y es `#nomads`; en la página va entre `#experiencia` y `#contacto`.
- [ ] El h2 no menciona agentes; los agentes solo aparecen en el callout.
- [ ] El aviso de demo es visible al lado del CTA de la demo en ES y EN.
- [ ] Las dos imágenes tienen `width`/`height`, son `lazy` y aplican los `sizes` indicados.
- [ ] Las cifras salen de `evidence.ts` y muestran la fecha de recuento; los totales de PR e issues solo aparecen como texto pequeño.
- [ ] No aparece ninguna mención a Neon ni a Futmondo.

### 6.5 Experiencia y sobre mí (`#experiencia`)

Contenido **existente** con una nueva presentación. Copia literal de los textos indicados de `PortfolioPage.astro@a824f4b`, movidos a `copy.ts`.

| Clave | ES | EN |
| --- | --- | --- |
| `exp.label` | 02 · Experiencia | 02 · Experience |
| `exp.title` (h2) | Trabajo profesional sobre sistemas que deben seguir funcionando. (existente, `:145`) | Professional work on systems that must keep running. (`:146`) |

Layout ≥ 64rem:
- **Columnas 1-4, sticky (`top: 6rem`)**: bloque `#perfil` con h3 "Sobre mí" / "About me", los dos párrafos de `:116-127` y la lista de datos `<dl>` de `:130-134` (Enfoque, Entorno, Sector, Base, Idiomas).
- **Columnas 5-12**:
  1. **Puesto**: `.card` con una línea de tiempo a la izquierda (nodo `--signal` + espina). Fecha mono "07/2022 — Actualidad" / "07/2022 — Present", "Dingus", h3 "Software Engineer", los dos párrafos de `:160-171` y las 4 responsabilidades de `:177-206` en una grid de 2×2 desde 48rem (cada una con número mono, `strong` y `p`). Chips de stack de `:209`. Se elimina el enlace "Ver caso de integración" porque el caso va justo debajo.
  2. **Caso de integración** (`id="caso-integraciones"`): h3 de `:606`, intro de `:609-612`, diagrama `Pull → Transform → Push` como 3 nodos en fila desde 48rem (columna en móvil) con flechas, secuencia A6, textos de `:617-631`, las 3 evidencias de `:635-646` y la nota de confidencialidad de `:656`. La etiqueta "Caso profesional anonimizado" / "Anonymised professional case study" se mantiene.
  3. **Código propio** (línea destacada con un marcador de nodo, Inter 600 a 1.125rem, justo antes del stack):

     | ES | EN |
     | --- | --- |
     | Además de configurar agentes, escribo código: en Dingus desarrollo y mantengo un motor de reservas con Django, Python, JavaScript, HTML/Jinja, Sass, CSS, MySQL y Apache, y un producto para la gestión de canales, hoteles e integraciones con React, Flask y MongoDB. | Beyond configuring agents, I write code: at Dingus I build and maintain a booking engine with Django, Python, JavaScript, HTML/Jinja, Sass, CSS, MySQL and Apache, and a product for managing channels, hotels and integrations with React, Flask and MongoDB. |

     Fuente: las dos primeras viñetas de la experiencia en Dingus de `cv/lluc-bosch-ramis.html` (no se nombran los productos internos, de acuerdo con `CODEX.md §7`). La integración Booking → GIATA del punto 2 (`PortfolioPage.astro:610`, "Implementé una integración…") es la otra prueba de código propio.
  4. **Stack** (`id="stack"`): h3 "Stack" y 5 grupos en una grid de 2 columnas desde 48rem: los 4 de `:22-27` + **"Desarrollo asistido por IA" / "AI-assisted development": Claude CLI · Agentes · Skills · Loops de trabajo iterativos** (`CODEX.md §9`; EN: Claude CLI · Agents · Skills · Iterative work loops). Las tecnologías son chips mono, sin iconos ni porcentajes.
- **Móvil**: el mismo orden en una columna (Sobre mí → Puesto → Caso → Código propio → Stack).

**Aceptación (Experiencia)**
- [ ] Todos los textos coinciden con las líneas de origen citadas (diff de contenido revisado por el Reviewer).
- [ ] Los anclajes `#perfil`, `#stack` y `#caso-integraciones` existen y `check-links` no informa de anclas rotas.
- [ ] En móvil, ningún contenido se oculta (DESIGN.md §24).

### 6.6 Contacto, footer y CV

**Contacto** (`#contacto`, panel `.on-ink`, `--radius-xl`, dentro del `.shell`, padding 32 en móvil y 64 en escritorio):

| Clave | ES | EN |
| --- | --- | --- |
| `contact.label` | 04 · Contacto | 04 · Contact |
| `contact.title` (h2) | ¿Hablamos? | Let's talk. |
| `contact.sub` | Construyamos algo que tenga sentido. (existente) | Let's build something that makes sense. (existente) |
| `contact.email` | lluc.bosch@gmail.com (enlace `mailto:` en tamaño "Email del contacto" de §4.2, con flecha que se desplaza al pasar el ratón) | igual |
| `contact.copy` (botón 44 px junto al email) | Copiar email → "Copiado" | Copy email → "Copied" |
| `contact.copyLive` (región `aria-live="polite"`, `sr-only`) | Email copiado al portapapeles | Email copied to clipboard |
| `contact.copyError` | No se ha podido copiar. Usa el enlace del email. | Couldn't copy. Use the email link. |
| `contact.actions` | Descargar CV (`.btn--signal`, `download`) · LinkedIn ↗ (`.btn--secondary`) · GitHub ↗ (`.btn--secondary`) | Download CV · LinkedIn ↗ · GitHub ↗ |

Copiar: `navigator.clipboard.writeText` dentro de `try/catch`; si falla, muestra `contact.copyError` (visible y en la región live). Sin `document.execCommand`.

**Footer** (`<footer class="site-footer">`, borde superior 1 px; 3 columnas desde 48rem y apilado en móvil):
- Columna 1: "Lluc Bosch Ramis" (Bricolage 650) + "Software Engineer".
- Columna 2: LinkedIn ↗ · GitHub ↗ · Email · CV.
- Columna 3: "Más proyectos en GitHub ↗" / "More projects on GitHub ↗".
- Fila inferior, mono `--muted`: "© 2026 Lluc Bosch Ramis · Hecho con Astro · Historial de cambios ↗" / "© 2026 Lluc Bosch Ramis · Built with Astro · Change history ↗" (no repite que la web la mantienen agentes; eso ya está en la sección de IA) (lista de PR integradas del portfolio) y "Volver arriba ↑" / "Back to top ↑" (`#inicio`).

**CV**: `public/cv-lluc-bosch-ramis.pdf` no se toca. Los enlaces de descarga (con `download`) están en el hero, en el header (≥ 48rem), en el menú móvil, en el contacto y en el footer.

### 6.7 Página 404 (`src/pages/404.astro`)

- `lang="es"`; el bloque EN va en un contenedor con `lang="en"`. Se mantienen `robots="noindex, nofollow"`, `includeProfileSchema={false}`, `includeLanguageAlternates={false}` y Vercel Analytics (los exigen `check-seo` y `check-analytics`).
- Visual: retícula de puntos y, en el centro, un mini-flujo de 3 nodos ("/" → "?" → "404") con el último conector roto (trazo discontinuo `--border-strong`) y la animación A14.
- Texto: h1 "Esta ruta no lleva a ninguna parte." + p "La página que buscas no existe o ha cambiado de dirección." (existentes). Separador. Bloque EN: p grande "This route doesn't lead anywhere." + p "The page you're looking for doesn't exist or has moved." (no es un heading, para mantener un único h1).
- Acciones: "Volver al portfolio" (`.btn--primary`, `/`) · "Back to the portfolio" (`.btn--secondary`, `/en`, `hreflang="en"`).
- Header simplificado: marca y botón de tema; sin navegación de secciones ni selector de idioma.

### 6.8 Metadatos, SEO y OG (bloque 8)

- `title`: se mantiene "Lluc Bosch Ramis — Software Engineer".
- `description` ES: "Portfolio de Lluc Bosch Ramis, Software Engineer especializado en tecnología hotelera y en desarrollo de software con equipos de agentes de IA." EN: "Portfolio of Lluc Bosch Ramis, a Software Engineer specialising in hospitality technology and software development with teams of AI agents." (el EN sigue empezando por "Portfolio of Lluc", como exige `check-seo`).
- JSON-LD: `mainEntity.description` **sin cambios** (`check-seo` exige "hospitality industry" en EN). `knowsAbout` añade "Orquestación de agentes de IA" / "AI agent orchestration", "Claude Code" y "Codex".
- `og:image:alt` / `twitter:image:alt` ES: "Lluc Bosch Ramis, Software Engineer: tecnología hotelera, producto web y equipos de agentes de IA"; EN: "Lluc Bosch Ramis, Software Engineer: hospitality tech, web products and AI agent teams".
- **Nueva `public/og-image.png`**, de 1200×630 (`check-seo` comprueba las dimensiones): fondo `#15140F` con retícula de puntos `rgb(243 241 234 / 0.09)`; monograma LB arriba a la izquierda; "Lluc Bosch Ramis" en Bricolage 700 a 96 px, `#F3F1EA`, con punto `#FF6B3D`; "Software Engineer" en Inter 500 a 36 px, `#A9A498`; línea mono a 16 px y tracking 0.12em, "HOSPITALITY TECH · WEB PRODUCT · AI AGENT TEAMS"; a la derecha, un mini-flujo de 5 nodos ("Issue → Plan → Code → Review → Merge") con el último en `#4CC38A`. Generación: HTML temporal fuera del repo con los woff2 de `node_modules/@fontsource-variable/*`, captura con Playwright a 1200×630 y `deviceScaleFactor: 1`; solo se versiona el PNG. Se elimina `public/og-image.svg` (no la referencia ningún archivo).
- **`public/favicon.svg`**: monograma LB nuevo (cuadrado de 32 px con radio 7, fondo `#15140F`, "LB" `#F6F4EF` y punto `#FF5B2E`).
- `theme-color`: `#F6F4EF` / `#0F0F0D`, actualizado por el script del tema.

---

## 7. Responsive, teclado y accesibilidad

### 7.1 Matriz responsive (móvil primero)

| Componente | 390 px (base) | 768 px | 1024 px | 1440 px |
| --- | --- | --- | --- | --- |
| Header | Marca (solo monograma hasta 40rem), ES/EN, tema, Menú | + nombre + botón CV | Navegación completa; sin botón Menú | igual |
| Hero | 1 columna; retrato de 72 junto a la etiqueta; CTA apilados; franja 2×2 | CTA en fila; franja 4×1 | 8 + 4 columnas (retrato 4:5 a la derecha) | igual; h1 hasta 116 px |
| IA-A flujo | Texto arriba; flujo con espina y bucles en texto | + gutters de bucles | Texto sticky a 5 columnas + flujo a 7 | igual |
| IA-B timeline | Resumen arriba | igual | 5 + 7 | igual |
| IA-C tarjetas | 1 columna | 2 columnas | 3 columnas | 3 columnas |
| IA-D skills | Apilado | apilado | 7 + 5 | igual |
| Nomads escenario | Escritorio a ancho completo; teléfono debajo al 60 % | Teléfono superpuesto | igual | igual |
| Nomads arquitectura | Capas apiladas y nodos en columna | Nodos de cada capa en fila | igual | igual |
| Experiencia | 1 columna | Responsabilidades 2×2; stack a 2 columnas | 4 (sticky) + 8 | igual |
| Contacto | Padding 32; email a 1.5rem con `overflow-wrap:anywhere` | Acciones en fila | Padding 64 | igual |

Extremos que hay que comprobar: 320 px sin scroll horizontal; zoom del 200 % en 1280 px sin pérdida de contenido (reflow WCAG 1.4.10); textos EN más largos (las etiquetas de los botones no se cortan); la cuenta de email a 320 px.

### 7.2 Teclado y foco

- Orden de tabulación: enlace "Saltar al contenido" / "Skip to content" (el primero, ya existe) → marca → navegación → CV → idioma → tema → (Menú) → CTA del hero → enlaces del hero → enlaces de la run card → Repetir → … en orden visual. Ningún `tabindex` positivo.
- Foco visible en todos los controles: `outline: 2px solid var(--focus); outline-offset: 3px;` con el radio del control. Dentro de `.on-ink` usa el token oscuro. Nunca `outline: none` sin un sustituto.
- `scroll-margin-top: 5rem` en las secciones y `scroll-padding-top` en `html`, para que el header sticky no tape el destino del ancla ni el elemento enfocado (WCAG 2.4.11).
- Menú móvil: `Escape` lo cierra y devuelve el foco al botón; al abrirse, el foco **no** salta automáticamente (no es un diálogo modal).
- Los botones Repetir y Copiar son `<button type="button">`. Los nodos de los diagramas no son focusables (no son interactivos); sus enlaces sí.

### 7.3 Semántica y lectores de pantalla

- Un único `h1` (hero). `h2` por sección (IA, Nomads, Experiencia, Contacto). `h3` por sub-bloque; `h4` en nodos y tarjetas.
- Landmarks: `header` (banner), `nav` × 2 con `aria-label` distinto, `main#contenido`, `footer`. Cada `section` con `aria-labelledby`.
- Flujo y timeline como `<ol>` (el orden importa). Los conectores, bucles, espinas, marcadores y la retícula llevan `aria-hidden="true"`.
- Diagrama de arquitectura: `<figure>` + `<figcaption>`; las dependencias son texto real ("usa → …").
- Las animaciones no anuncian nada; el único `aria-live` es el de copiar el email.
- Imágenes: alt descriptivos (§6.2 y §6.4); la retícula es CSS.
- Enlaces externos: ↗ visible + texto oculto de "pestaña nueva".
- Cumplir html-validate `recommended,a11y`: sin `style` inline en el HTML, sin `aria-label` en elementos que no lo admiten (usa `aria-labelledby` o etiquetas en `section`, `nav`, `ul`, `ol`, `figure`), sin roles redundantes y con `button type` siempre presente.

---

## 8. Archivos afectados

| Acción | Ruta |
| --- | --- |
| Nuevo | `src/styles/tokens.css`, `src/styles/motion.css`, `src/i18n/copy.ts`, `src/data/evidence.ts`, `src/scripts/sequence.ts`, `src/scripts/reveal.ts`, `src/scripts/theme.ts`, `src/scripts/nav.ts`, `src/scripts/copy-email.ts`, `src/assets/projects/nomads-home-mobile.webp` |
| Nuevo (componentes) | `src/components/Hero.astro`, `RunCard.astro`, `AiSection.astro`, `AgentFlow.astro`, `TaskTimeline.astro`, `CapabilityGrid.astro`, `SkillSpec.astro`, `NomadsCase.astro`, `ArchitectureLayers.astro`, `ExperienceSection.astro`, `ContactSection.astro`, `SiteFooter.astro` |
| Reescrito | `src/styles/global.css`, `src/components/Header.astro`, `src/components/SectionHeading.astro`, `src/components/PortfolioPage.astro` (queda solo como composición de secciones), `src/layouts/BaseLayout.astro` (fuentes, precarga, theme-color, scripts globales), `src/pages/404.astro` |
| Sin cambios | `src/pages/index.astro`, `src/pages/en/index.astro`, `public/cv-lluc-bosch-ramis.pdf`, `cv/*`, `src/assets/profile/lluc-bosch-ramis.webp`, `public/robots.txt`, `vercel.json`, `.github/workflows/ci.yml`, `scripts/check-lighthouse.mjs`, `scripts/check-seo.mjs`, `scripts/check-analytics.mjs`, `scripts/serve-dist.mjs`, `playwright.config.ts` |
| Modificado (punto de control 1) | `astro.config.ts` incorpora `build: { inlineStylesheets: "always" }` para que el navegador pueda aplicar el CSS al recibir el HTML y evitar la petición de una hoja externa en la ruta crítica del LCP. |
| Modificado (solo lista de enlaces + comprobaciones nuevas) | `scripts/check-links.mjs` |
| Borrado | `src/assets/projects/neon-catalog.png`, `neon-customizer.png`, `futmondo-market.webp`, `futmondo-bid.webp`, `futmondo-budget.webp`, `public/og-image.svg` |
| Regenerado | `public/og-image.png`, `public/favicon.svg` |
| Tests | `tests/e2e/portfolio.spec.ts`, `localization.spec.ts`, `mobile-menu.spec.ts` (actualizados); `ai.spec.ts`, `nomads.spec.ts`, `motion.spec.ts`, `keyboard.spec.ts`, `not-found.spec.ts` (nuevos) |
| Docs | `DESIGN.md` (reescrito al nuevo sistema), `README.md` (proyectos, estructura y tipografía), `CODEX.md` (solo §12 y §19, según §13.1) |
| Dependencias | Plan B de §4.2 aplicado. Se retiraron Bricolage de `package.json` y `package-lock.json`, su import en `BaseLayout.astro` y su precarga. |

CODEX.md §3 pide no crear componentes "solo para reducir unas pocas líneas". La partición anterior está justificada porque `PortfolioPage.astro` mide hoy 799 líneas y cada sección nueva tiene lógica y estructura propias. No crees componentes `Button` ni `Chip`: son clases CSS.

---

## 9. Plan de implementación (8 bloques del brief §2, un commit por bloque, una sola rama y una sola PR)

Este handoff es el **primer commit** de la rama (lo hace el Tech Lead). Después:

### Bloque 1: Fundamentos
- **Antes de tocar nada:** en `main` limpio, `npm ci && npm run check:lighthouse` tres veces; anota en la evidencia de cierre la mediana de LCP, CLS y performance para ES y EN (línea base).
- Añade la dependencia de la fuente; crea `tokens.css` y `motion.css` y reescribe la base de `global.css` (reset, tipografía, `.shell`, grid, `.section`, `.btn`, `.chip`, `.card`, `.node`, `.link`, `.ext`, foco, `forced-colors`, `prefers-reduced-motion`); `BaseLayout` (imports, precarga, `theme-color` nuevos, `html.js`); scripts `reveal.ts`, `sequence.ts`, `theme.ts` (incluida A9); `copy.ts` con el tipo de paridad; `evidence.ts` con recuentos recontados.
- **Aceptación:** `npm run check` y `npm run build` en verde. Una página de prueba no es necesaria: los tokens se validan en el bloque 2. `prefers-reduced-motion` desactiva `scroll-smooth`. Las clases de §4.4 existen. Las tablas de contraste de §4.1 se reproducen con los valores exactos.

### Bloque 2: Hero + navegación
- `Header.astro` (§6.1) y `Hero.astro` (§6.2), con A7, A8, A10, A11 y A15. El orden de secciones de `PortfolioPage.astro` queda ya fijado: Hero → IA → Experiencia → Nomads → Contacto.
- **Aceptación:** criterios de §6.2; `mobile-menu.spec.ts` y `localization.spec.ts` actualizados en verde; selector ES/EN conservando el hash; tema persistente.
- **Punto de control de diseño 1** (QA): capturas del build local a 1440×900 y 390×844, ES y EN, claro y oscuro (8 capturas del primer viewport + 2 de página completa), más un vídeo o traza del foco del hero y del cambio de tema. Revisan `senior-product-designer` (comparación con §6.2 y §4) y `recluiter` + `review-portfolio` (prueba de los 10 s). Máximo 3 rondas.

### Bloque 3: Sección de IA y orquestación
- `AiSection.astro` (incluye el bloque A "Qué hago yo / qué hacen los agentes"), `AgentFlow.astro`, `RunCard.astro` (trasladada desde el hero), `TaskTimeline.astro`, `CapabilityGrid.astro` y `SkillSpec.astro` (§6.3).
- **Aceptación:** criterios de §6.3; `ai.spec.ts` en verde; búsqueda manual en `dist/` sin términos de infraestructura (además de la comprobación automática de §10.2).

### Bloque 4: Caso de estudio Nomads
- `NomadsCase.astro` y `ArchitectureLayers.astro` (§6.4); nuevo asset del móvil.
- **Aceptación:** criterios de §6.4; `nomads.spec.ts` en verde.
- **Punto de control de diseño 2** (QA): mismas 8 + 2 capturas, más capturas de `#ia` y `#proyectos` a 1440 y 390 en ES/EN y claro/oscuro, y un vídeo del flujo de agentes y de las capas de arquitectura. Revisan el diseñador y el recruiter. Máximo 3 rondas.

### Bloque 5: Experiencia y sobre mí
- `ExperienceSection.astro` (§6.5), con A6.
- **Aceptación:** criterios de §6.5; textos idénticos a los de origen.

### Bloque 6: Contacto, footer, CV y 404
- `ContactSection.astro`, `SiteFooter.astro`, `404.astro` (§6.6, §6.7), A13 y A14.
- **Aceptación:** criterios de §6.6 y §6.7; `not-found.spec.ts` en verde; copiar email probado en el proyecto de escritorio.

### Bloque 7: Retirar Neon Led Spain y Futmondo
- Borra las secciones, imports y assets de §8; quita el test de Futmondo de `portfolio.spec.ts`; actualiza `check-links.mjs` (§10.2). Los repositorios `neonweb` y `futmondojobs` **no se tocan**.
- **Aceptación:** búsqueda (`grep -ri "neon\|futmondo" src tests scripts dist`) sin resultados, salvo la lista de prohibidos de `check-links.mjs`; `check:links` en verde.

### Bloque 8: Paridad ES/EN, SEO/OG y documentación
- Metadatos y OG de §6.8; `favicon`; `DESIGN.md` reescrito con este sistema (tokens, tipografía, retícula, animación y reglas de reduced motion); `README.md` (proyecto destacado = Nomads, sin Neon/Futmondo, tipografía, estructura con `src/i18n`, `src/data` y `src/scripts`); `CODEX.md` solo en §12 y §19 (§13.1, punto 6).
- **Aceptación:** `check:seo` en verde; test de paridad en verde; el README no enlaza `/#futmondo-bot`.
- **Punto de control final**: capturas completas de todas las secciones (1440 y 390, ES/EN, claro/oscuro), vídeo de todas las animaciones y traza con `reducedMotion: 'reduce'`. Validación del diseñador contra este handoff y veredicto de `review-portfolio` con puntuación, que debe superar 77/100 (auditoría de 2026-12).

Después: la comprobación completa previa al merge, QA funcional, revisión del Reviewer, merge y prueba rápida en producción (brief §2, Fase 3).

---

## 10. Tests y comprobaciones

### 10.1 Tests E2E (Playwright; proyectos `desktop` y `mobile` de `playwright.config.ts`, sin cambios de configuración)

| Archivo | Test | Aserciones |
| --- | --- | --- |
| `portfolio.spec.ts` (actualizado) | presenta quién es Lluc en el primer viewport | h1 `/Lluc Bosch\s*Ramis/`, imagen "Retrato de Lluc Bosch Ramis", texto "Software Engineer" y enlace "Descargar CV": todos `toBeInViewport()`; el lead contiene "Dingus" y "07/2022"; enlace "Ver experiencia" con `href="#experiencia"`; el orden de `main > section[id]` es `inicio, ia, experiencia, proyectos, contacto` |
| | el CTA principal lleva a la sección de IA | enlace "Ver cómo trabajo con IA" con `href="#ia"`; clic → URL `#ia` y h2 "Equipos de agentes de IA, con ingeniería alrededor." visible |
| | ofrece un CV descargable | igual que ahora (`href`, `download`, `content-type: application/pdf`) |
| | persiste el tema elegido | igual que ahora (labels "Activar modo oscuro/claro", clase `dark` y `localStorage`) |
| `ai.spec.ts` (nuevo) | muestra el equipo de agentes | `#agent-flow > li` cuenta 7; textos "Tech Lead", "Developer", "Reviewer", "QA", "Claude" y "Codex" visibles; chip "Nunca force push" |
| | el timeline enlaza a evidencias reales | enlaces a `nomads/issues/25`, `pull/27`, `issues/29` y `pull/31` con `target=_blank` y `rel` que contiene `noopener` y `noreferrer`; cada `time` tiene `datetime` terminado en `Z` |
| | la ficha de skill es real | `figure` contiene "review-portfolio" y enlaza a `docs/audits/2026-12-auditoria-portfolio.md` |
| | reparto de papeles y vocabulario prohibido | el bloque "Qué hago yo / qué hacen los agentes" tiene 2 listas; `page.content()` en `/` y `/en` no contiene "recluiter", "validación humana", "human validation", "respondo del resultado", "own the outcome", "24/7" ni "sin gasto" |
| | la animación del flujo termina y se puede repetir (`reducedMotion: 'no-preference'`) | `scrollIntoViewIfNeeded` → `data-state="done"` con `timeout: 6000`; clic en "Repetir el flujo" → `playing` → `done` |
| `nomads.spec.ts` (nuevo) | Nomads es el único proyecto | `#proyectos article` cuenta 1 con `id="nomads"`; enlaces al repo y a `https://viajes.llucbosch.com`; aviso "Entorno de pruebas compartido…" visible; "Más proyectos en GitHub" → `https://github.com/lluc898` |
| | los proyectos retirados no aparecen (ES y EN) | `page.content()` sin "Neon Led", "Futmondo", `neonweb`, `futmondojobs` ni `neonledspain` |
| `localization.spec.ts` (actualizado) | ES → EN conservando la sección | `/#proyectos` → enlace "View this page in English" con `href="/en#proyectos"` → h2 EN de Nomads visible; botón "Enable dark mode" |
| | metadatos recíprocos y vuelta a ES | igual que ahora con `/en#ia` → `/#ia` y el h2 ES de IA |
| | paridad estructural ES/EN (nuevo) | en `/` y `/en`, el mismo número de `h2`, `h3`, `a[href]`, `[data-step]`, `img` y `section[id]`, con los mismos `id` |
| `mobile-menu.spec.ts` (actualizado) | abre y cierra tras navegar | como ahora, con el enlace `/Nomads/` → `#proyectos` |
| | Escape cierra y devuelve el foco (nuevo) | abrir → `Escape` → `aria-expanded="false"`, menú oculto y foco en el botón "Menú" |
| `keyboard.spec.ts` (nuevo, solo desktop) | skip link y foco visible | primer `Tab` enfoca "Saltar al contenido"; `Enter` → la URL termina en `#contenido`; en los 10 siguientes `Tab`, el elemento activo tiene `outline-style` distinto de `none` y `outline-width` ≥ 2 px |
| `not-found.spec.ts` (nuevo) | 404 bilingüe | `request.get('/no-existe')` devuelve estado 404; `page.goto('/404')`: h1 "Esta ruta no lleva a ninguna parte.", enlaces a `/` y `/en`, y `meta[name=robots]` = `noindex, nofollow` |
| `motion.spec.ts` (nuevo) | **reduced motion: todo visible y estático** (`test.use({ reducedMotion: 'reduce' })`) | Tras `goto('/')`, sin hacer scroll: todos los `[data-reveal]` tienen `opacity` = `1` y `transform` = `none`; `[data-sequence]` (run card, flujo, arquitectura, integración) tienen `data-state="done"`; `[data-sequence-replay]` están ocultos; `scrollBehavior` de `html` = `auto`; tras `mouse.wheel(0, 6000)` y esperar 300 ms, `document.getAnimations().filter(a => a.playState === 'running').length === 0`; el clic en el tema cambia la clase `dark` sin `::view-transition` (`document.startViewTransition` no se llama: espiado con `page.addInitScript`) |
| | reduced motion en EN | lo mismo en `/en` |
| | movimiento permitido: los reveals aparecen al hacer scroll | `reducedMotion: 'no-preference'`: un `[data-reveal]` de `#experiencia` empieza con `opacity` < 1 y, tras `scrollIntoViewIfNeeded`, llega a `1` |
| | sin JS el contenido es visible | `test.use({ javaScriptEnabled: false })`: h2 de IA, nodos del flujo y run card visibles con `opacity` 1 |

No se elimina ningún recorrido clave: hero, proyectos (ahora Nomads), CV, contacto, idioma y tema siguen cubiertos. El único test retirado es el de Futmondo, sustituido por `nomads.spec.ts`.

### 10.2 `scripts/check-links.mjs` (cambio permitido y acotado)

Sustituye la lista `requiredHref` (líneas 65-78) por esta (16 entradas, más que las 12 actuales), comprobada en ES y EN:

```
"#ia", "#proyectos", "#experiencia", "#contacto",
"/cv-lluc-bosch-ramis.pdf",
"mailto:lluc.bosch@gmail.com",
"https://www.linkedin.com/in/lluc-bosch-ramis-80959b213/",
"https://github.com/lluc898",
"https://github.com/lluc898/nomads",
"https://viajes.llucbosch.com",
"https://github.com/lluc898/nomads/issues/25",
"https://github.com/lluc898/nomads/pull/31",
"https://github.com/lluc898/portfolio/pull/8",
"https://github.com/lluc898/portfolio/blob/main/.github/workflows/ci.yml",
"https://github.com/lluc898/portfolio/pulls?q=is%3Apr+is%3Amerged",
"https://github.com/lluc898/nomads/pulls?q=is%3Apr+is%3Amerged"
```

Atención: en el HTML generado, `&` y `%` pueden salir escapados; comprueba el `href` tal como lo emite Astro y ajusta la cadena, no la lógica. Añade además, sin tocar el resto del script:
1. **Enlaces prohibidos** en `index.html`, `en/index.html` y `404.html`: ningún `href` contiene `neonweb`, `futmondojobs` ni `neonledspain`.
2. **Comprobación de fuga de infraestructura** sobre el texto de las tres páginas sin etiquetas `<script>`/`<style>`: falla si encuentra una IPv4 (`/\b(?:\d{1,3}\.){3}\d{1,3}\b/`), `/srv/` o `localhost`.
3. Los asserts de `download` del CV y de los enlaces de idioma se mantienen tal cual.

### 10.3 Comprobaciones del repositorio (comandos existentes)

| Comando | Resultado esperado |
| --- | --- |
| `npm run check` | 0 errores y 0 avisos de Astro/TypeScript (la paridad de `copy.ts` incluida) |
| `npm run build` | build correcto, `dist/{index,en/index,404}.html` |
| `npm run check:a11y` | html-validate sin errores |
| `npm run test:e2e` | todos los tests en verde en `desktop` y `mobile` |
| `npm run check:lighthouse` | ES y EN: perf ≥ 95, a11y 100, BP 100, SEO 100, LCP ≤ 2500 ms (y ≤ línea base × 1.05), CLS ≤ 0.1 |
| `npm run check:analytics` | correcto |
| `npm run check:seo` | correcto |
| `npm run check:links` | correcto, con la lista ampliada y las comprobaciones nuevas |
| Comprobación completa previa al merge | todo en verde |

---

## 11. Matriz de validación (QA)

| Superficie | Viewport | Tema | Entrada / AT | Estado | Esperado |
| --- | --- | --- | --- | --- | --- |
| `/` y `/en`: hero | 390×844, 1440×900 | claro y oscuro | táctil / ratón | carga | h1, retrato, lead y CV en el primer viewport; el lead empieza por Dingus |
| `/`: hero | 320×640 | claro | táctil | carga | sin scroll horizontal; h1 en 2 líneas sin desbordar |
| Header | 390, 1024, 1440 | ambos | teclado | menú, idioma, tema | `Escape` cierra el menú; ES/EN conserva el hash; cortinilla de tema (o cambio instantáneo con movimiento reducido) |
| `#ia` flujo | 390, 1440 | ambos | ratón | entrar en viewport / Repetir | 7 nodos; secuencia ≤ 4 s; bucles visibles desde 768 |
| `#ia` timeline | 390, 1440 | ambos | — | scroll | horas de Madrid; enlaces correctos |
| `#proyectos` | 390, 1440 | ambos | — | carga lazy | imágenes sin CLS; aviso de demo visible |
| `#experiencia` | 390, 1440 | ambos | — | — | textos idénticos a los de origen; Pull → Transform → Push |
| `#contacto` | 390, 1440 | ambos | teclado + ratón | copiar email | "Copiado" y anuncio en la región live; foco visible sobre el panel invertido |
| `/404` | 390, 1440 | ambos | — | — | ES + EN; dos acciones |
| Todo | 1440 | ambos | `reducedMotion: reduce` | scroll completo | sin animaciones en marcha; todo visible |
| Todo | 1280 al 200 % de zoom | claro | teclado | — | reflow sin pérdida de contenido |
| Todo | 1440 | claro | `forced-colors: active` (emulación de Chromium) | — | nodos, chips y foco visibles |

---

## 12. Condiciones de parada

Para y documenta, sin inventar, si:
1. Una cifra recontada no coincide con la de este documento: usa la nueva y actualiza `countedAt`; si la diferencia cambia el sentido de una frase (por ejemplo, si alguna issue de auditoría se reabre y ya no son "cerradas cada una con su PR"), para y pregunta.
2. Bricolage rompe el presupuesto: aplica el plan B de §4.2.
3. Un texto de este documento choca con una respuesta del usuario a §13.2: manda el usuario.
4. Hace falta cualquier dato sobre Lluc que no esté aquí ni en las fuentes de §0.1.
5. Un check exige bajar un umbral para pasar: no se baja; se cambia el diseño.
6. Aparece en el HTML cualquier dato de infraestructura.

---

## 13. Decisiones tomadas y "Necesito del usuario"

### 13.1 Decididas por el Tech Lead (2026-12-11; definitivas, se aplican sin preguntar)

1. **Familias de modelo por rol**: Tech Lead y Reviewer = Claude; Developer y QA = Codex (brief §1). "Fable" es correcto.
2. **Cifra de auditoría de Nomads**: se usa **32** (verificada en GitHub), no "~40".
3. **`lluc898/codex-agents-skills`**: no se enlaza.
4. **`improve-ui`**: se presenta como "adaptada".
5. **Ejemplo de tarea**: #25 → PR #27 → #29 → PR #31 (filtros de búsqueda, funcional y no sensible). Descarté #46 → PR #59 porque procede de la auditoría de seguridad (#41, `origen:auditoria`).
6. **`CODEX.md`**: el bloque 8 lo actualiza **solo** donde contradice el brief: §12 (lista y orden de secciones: Hero → IA → Experiencia → Nomads → Contacto, sin sección Stack aparte) y §19 (las animaciones siguen el sistema de `DESIGN.md`, con secuencias de una sola reproducción y alternativa reduced-motion). Nada más.
7. **Hitt Group**: no se añade.
8. **Disponibilidad**: no se muestra.
9. **Claude en Dingus**: el CV dice literalmente "Claude CLI desde terminal"; la web usa esa formulación y **no** afirma que se use Claude Code en Dingus.

### 13.2 Necesito del usuario (para el informe final; no bloquea la implementación)

1. **Decisiones concretas tuyas en Nomads** (arquitectura, alcance o reglas), si quieres que aparezcan. Hoy la web no te atribuye ninguna.
2. **Detalle de OpenClaw**: hoy solo se menciona ("configuro y opero equipos de agentes sobre Orca y OpenClaw").
3. **Revisiones y QA de agentes**: ¿hay un registro compartible de la plataforma que quieras enlazar? Las PR #8, Nomads #27 y #31 no tienen reviews registradas en GitHub; la PR #31 declara pendiente la prueba en dispositivo.
4. **Dingus**: ¿acepta que se le nombre en relación con Booking → GIATA y Claude CLI?
5. **Hitt Group**: el CV dice "Dingus · Hitt Group" y la web solo "Dingus". ¿Quieres añadirlo más adelante?
6. **Puesto y condiciones**: ¿quieres publicar puesto objetivo, modalidad o disponibilidad?
7. **Métricas**: ¿hay métricas reales y publicables que deban añadirse?
8. **PDF del CV**: confirmar si menciona Neon o Futmondo. El PDF no se modifica.

---

## 14. Evidencia de cierre (la rellena el Developer o QA)

- Línea base de LCP del diseñador (3 ejecuciones): ES 2109 ms · EN 2103 ms. Límites del punto de control: ES 2214 ms · EN 2208 ms.
- Punto de control 1, Parte A (3 ejecuciones, Node 24.24.0): ES LCP 2032 ms / CLS 0.013 / perf 98 · EN LCP 2033 ms / CLS 0.000 / perf 98. Accesibilidad, buenas prácticas y SEO obtuvieron 100 en las seis auditorías. `html-validate` pasó en las tres rutas generadas.
- Parte A: La comprobación completa previa al merge pasó las ocho comprobaciones. En Chromium a 390 px, en ES y EN, el contraste del CV del menú fue 16.78:1 en claro y 16.98:1 en oscuro. El CTA de IA obtuvo 5.96:1 en claro y 6.78:1 en oscuro.
- Bloque 3, después de corregir el orden del bloque 2 (3 ejecuciones, Node 24.24.0): ES LCP 2105 ms / CLS 0.013 / perf 97 · EN LCP 2104 ms / CLS 0.000 / perf 97. Accesibilidad, buenas prácticas y SEO obtuvieron 100 en las seis auditorías. Pasaron las 29 pruebas E2E, `html-validate` y la comprobación de enlaces. La revisión de los tres HTML generados no encontró datos de infraestructura ni vocabulario prohibido.
- Bloque 4 (3 ejecuciones, Node 24.24.0): ES LCP 2109 ms / CLS 0.013 / perf 97 · EN LCP 2107 ms / CLS 0.000 / perf 97. Accesibilidad, buenas prácticas y SEO obtuvieron 100 en las seis auditorías. Pasaron las 33 pruebas E2E, `html-validate` y la comprobación de enlaces.
- Alcance del punto de control 2 acordado con el coordinador. Neon y Futmondo siguen en `#proyectos` hasta el bloque 7, con su cobertura y la lista vigente de enlaces obligatorios. La aceptación de proyecto único se comprueba tras su retirada.
- Punto de control 2 en Chromium. Capturas del hero, IA y Nomads a 390 y 1440 px, ES y EN, claro y oscuro, más dos páginas completas y vídeo y traza de las dos secuencias. El h1, el retrato, el lead y el CV caben en el primer viewport comprobado. El ancho del documento coincidió con el viewport a 320, 390, 640, 768, 1024 y 1440 px.
- Tamaños en el punto de control 2: JS empaquetado 1,7 kB gzip, CSS de cada home 14,7 kB gzip, dos fuentes latinas de 88,7 kB en la primera carga. Altura provisional en ES a 390 px de 26 527 px, por encima del objetivo final de 12 000 px. La medida incluye las secciones pendientes de rediseño y los proyectos con retirada prevista en el bloque 7.
- Desviaciones de texto aceptadas en la revisión del punto de control 2. La introducción de Nomads identifica el producto en una frase y «El problema» conserva el detalle del README. El inglés usa «places» y «organize». La contribución de Lluc cita los criterios de la [issue #25](https://github.com/lluc898/nomads/issues/25), cuya autoría y condición de mostrar viajes activos por defecto se verificaron con `gh`, y la configuración del equipo, sus reglas y sus controles de CI, revisión y QA descritos en el brief. Orca se describe por su función. Las tarjetas de capacidades conservan Claude Code, Codex y la elección de modelos. El diagrama y el reparto de roles cubren el resto. Nomads conserva una sola referencia a la PR #114 y el enlace directo al workflow.
- Correcciones visuales del punto de control 2. En el HTML generado para ES y EN se verificaron los espacios en los recuentos, los separadores y las dependencias de Nomads. Los h4 computan a peso 650 y el recuento de auditorías usa `--ink` en ambos temas. Las dependencias figuran junto a cada nodo y se retiraron los conectores genéricos entre capas.
- Bloque 5, Experiencia (3 ejecuciones, Node 24.24.0). ES LCP 2109 ms / CLS 0.013 / perf 97 · EN LCP 2104 ms / CLS 0.000 / perf 97. La línea de código propio usa las dos primeras viñetas de Dingus en [la fuente del CV](../cv/lluc-bosch-ramis.html#L311). El caso Booking → GIATA conserva el texto, el orden del flujo y la nota de confidencialidad del portfolio de origen.
- Bloque 6, Contacto, footer y 404 (3 ejecuciones, Node 24.24.0). ES LCP 2105 ms / CLS 0.013 / perf 97 · EN LCP 2105 ms / CLS 0.000 / perf 97. Los seis E2E nuevos validan destinos de contacto, atributo de descarga, portapapeles y 404 bilingüe en Chromium de escritorio y móvil. La extracción de los 1 808 glifos del PDF mediante sus mapas ToUnicode no encontró menciones de Neon Led Spain ni Futmondo Telegram Bot.
- Bloque 7, Nomads como único proyecto (3 ejecuciones, Node 24.24.0). ES LCP 1955 ms / CLS 0.013 / perf 98 · EN LCP 1955 ms / CLS 0.000 / perf 98. La validación exige los 16 destinos de §10.2, comprueba los enlaces y el texto de las tres rutas e identifica los proyectos retirados. Pasaron los ocho E2E de proyectos e idioma.
- Bloque 8 antes de las correcciones de cierre (3 ejecuciones, Node 24.24.0). ES LCP 1955 ms / CLS 0.013 / perf 98 · EN LCP 1955 ms / CLS 0.000 / perf 98. Accesibilidad, buenas prácticas y SEO obtuvieron 100 en las seis auditorías. Pasaron 47 pruebas E2E, incluidas paridad ES/EN, foco al navegar con teclado, movimiento reducido y lectura sin JavaScript.
- Tamaños finales. Los scripts de cada home suman aproximadamente 3,6 kB gzip, incluido el código inline y la analítica. El CSS inline suma 12,8 kB gzip y las dos fuentes latinas de primera carga suman 88,7 kB.
- Altura medida en la versión anterior al cierre a 390 px en Chromium, en ambos temas: ES 16 704 px · EN 16 214 px. La corrección de copy y espaciado de la tarea real se vuelve a medir y se registra abajo con el objetivo revisado.
- [x] Recuentos de `evidence.ts` verificados con `gh` el 2026-12-11. Las consultas de §6.0 devolvieron 59 PR integradas y 57 issues cerradas en Nomads, 32 de auditoría y 12 encoladas por agentes, y 5 PR integradas en el portfolio. El valor de `countedAt` coincide con la fecha de verificación. GitHub confirma una PR integrada distinta para cada una de las 32 issues de auditoría.
- [x] Secciones §6.2–§6.8 implementadas. La descripción de Orca, el alcance de la autoría en Nomads y el recorte de tarjetas repetidas siguen las correcciones aceptadas en el punto de control 2.
- Capturas finales en Chromium a 390 y 1440 px, ES y EN, claro y oscuro, con comparación visual del hero frente a `a824f4b`. El h1, retrato, lead y CV caben en el primer viewport. El ancho del documento coincidió con el viewport a 320, 390, 640, 768, 1024 y 1440 px. El vídeo recorre las cuatro secuencias y las transiciones de tema e idioma. Una segunda traza cubre movimiento reducido y colores forzados.
- [x] Comprobaciones de §10.3 ejecutadas tras las correcciones de cierre: la comprobación completa previa al merge pasó; Node 24, instalación limpia, build, accesibilidad, E2E, Lighthouse, Analytics, SEO y enlaces sin bajar umbrales. El LCP final se vuelve a medir y se registra en la actualización de cierre.
- [x] Capturas y vídeos de los 3 puntos de control enlazados o descritos en la PR. La matriz EN se generó desde `/en/` para 390 y 1440 px, claro y oscuro, con vista inicial, página completa y secciones; cada captura confirmó `lang="en"`. `design-plans/evidence/2026-12-11-close/` contiene capturas comparativas ES/EN de antes y después a 390 y 1440 px.
- [x] Desviaciones documentadas con evidencia: UI-006 se acepta con el objetivo revisado a ≤ 17 000 px a 390 px; recortes adicionales quedan para una issue posterior. Las vistas no verificadas (Safari/Firefox, lector de pantalla real, zoom 200 % y forced-colors) siguen indicadas.
- [x] Decisiones de §13.1 aplicadas. Las respuestas aún pendientes de §13.2 se enumeran en la PR para el usuario.

### Correcciones de cierre (2026-12-11)

- El handoff usa «la comprobación completa previa al merge»; no incluye el nombre de herramientas internas de comprobación.
- `package-lock.json` coincide byte por byte con `origin/main`; `npm ci` no añadió ni cambió dependencias.
- El reveal muestra elementos ya pasados, y al pulsar End o saltar a un ancla muestra todo; el temporizador de seguridad es de 10 segundos. El E2E comprueba con opacidad 1 el h2 de Nomads, la ficha de skill y el primer evento de la tarea tras saltar al final.
- La descripción de IA separa revisión/QA de agentes en la plataforma de orquestación de la evidencia pública en GitHub. La tarea de Nomads aclara que la issue #29 fue encolada con `origen:bot` y que PR #31 deja pendiente QA en dispositivo. Se consultaron las PR #27 y #31.
- Se retiró la nota visible de fuente junto al texto de código propio; el origen del texto queda como comentario de trazabilidad en el código.
- Se ajustó el tamaño del email para una sola línea en los anchos comprobados; la flecha conserva su caja inline. Se eliminaron los estilos muertos `.grid-12` y `.foundation-display`; el acceso a localStorage ahora está protegido.
- C-3 verificado en Chromium a 320, 360, 390 y 1440 px: el texto del email ocupa un rectángulo de línea y `document.documentElement.scrollWidth` coincide con el viewport.
- Cierre Lighthouse, tres ejecuciones, Node 24.24.0: ES LCP mediano 1955 ms / CLS 0.013 / perf 98 · EN LCP mediano 1954 ms / CLS 0.000 / perf 98. Accesibilidad, buenas prácticas y SEO puntuaron 100 en ambas rutas; LCP bajo los límites de 2214/2208 ms.
- La comprobación completa previa al merge pasó las ocho comprobaciones después de las correcciones; `npm ci` mantuvo limpio el lockfile. Las 49 pruebas E2E pasaron en Chromium móvil y escritorio.
- Método de altura: `document.documentElement.scrollHeight` en Chromium a 390 px, tras recorrer toda la página y cargar fuentes; ES y EN se midieron con el mismo método. Resultado final: ES 16 989 px · EN 16 451 px. El objetivo actualizado de ≤ 17 000 px se cumple en ambas rutas.
- Se redujeron el título y el copy duplicado de la tarjeta de tarea, y se compactó ligeramente su timeline móvil para respetar el objetivo revisado sin quitar contenido requerido.

---

## 15. Prompt para el agente de desarrollo

```text
Trabaja en este repositorio e implementa el handoff de diseño completo de `design-plans/2026-12-rediseno-portfolio.md` (issue #12: rediseño total del portfolio).

Lee el handoff entero antes de editar. Comprueba sobre el estado actual del repositorio que siguen siendo válidas todas las rutas, líneas de origen, tokens, componentes, scripts de comprobación y suposiciones que cita. Después implementa los 8 bloques de la §9 en orden, con un commit por bloque en la misma rama y una única PR, incluidos los tests de la §10 y el cambio acotado de `scripts/check-links.mjs` de la §10.2.

Reglas: no inventes ningún dato sobre Lluc (todo texto sale del handoff o de las fuentes de su §0.1); no publiques ningún detalle de infraestructura; recuenta las cifras de GitHub con las consultas de la §6.0 y actualiza `countedAt`; mantén ES y EN sincronizados a través de `src/i18n/copy.ts`; no toques el PDF del CV, la foto, los datos de contacto ni LinkedIn; no añadas más dependencias que `@fontsource-variable/bricolage-grotesque`; no bajes ningún umbral de Lighthouse, accesibilidad, SEO ni enlaces, y no desactives tests. Respeta el sistema de animación de la §5, con la alternativa completa para `prefers-reduced-motion`, sin CLS y con un LCP igual o mejor que la línea base que mides en el bloque 1.

Si te encuentras una condición de parada de la §12 o una suposición que ya no se cumple, documenta la evidencia y pregunta en lugar de decidir el diseño por tu cuenta. Las decisiones de la §13.1 y de la sección final "Ronda recruiter 1" son definitivas y prevalecen sobre cualquier texto anterior que las contradiga; los puntos de la §13.2 no bloquean y van al informe final.

Ejecuta la matriz de validación de la §11 y las comprobaciones de la §10.3. Rellena la §14 (Evidencia de cierre) del handoff con los resultados, las mediciones, la verificación visual hecha y cualquier desviación justificada. Termina con un resumen breve de los archivos cambiados, las secciones completadas, los resultados de validación y los bloqueos que queden.
```

---

## Ronda recruiter 1 (2026-12-11)

**Feedback** (`recluiter` + `review-portfolio`): veredicto **APROBADO CON CAMBIOS**. Puntuación estimada: ≈79/100 tal cual y 84-87 con los cambios (la base es 77/100, de la auditoría de 2026-12). Puntos señalados:
- El papel de Lluc frente al de los agentes era ambiguo ("validación humana", "respondo del resultado") y no estaba respaldado por el brief, que describe un flujo autónomo.
- Los agentes aparecían como sujeto en varios textos y en el h2 de Nomads, lo que diluía la autoría de Lluc.
- El ejemplo de la tarea era un fallo de seguridad: una lectura poco favorable para un recruiter.
- El hero priorizaba los agentes sobre el puesto en Dingus; la run card competía con el retrato y el CTA del CV era secundario.
- Sobraba tono de marketing ("24/7", "sin trabajo, sin gasto") y había riesgo de sobreafirmación con Orca/OpenClaw.
- La experiencia quedaba lejos (después de Nomads), faltaba una línea explícita de código propio y las cifras totales de PR pesaban más que las de calidad.
- Detalles: el nombre `recluiter` en la web, "mantenido con agentes" repetido en el footer, el chip "Nunca inventar datos" y "El problema" de Nomads parafraseado.

**Decisiones del Tech Lead aplicadas en este documento**
1. **Autoría y autonomía**: se eliminan "validación humana del resultado" y "respondo del resultado". Lluc diseña y configura el equipo (roles, reglas y puertas de calidad: CI, revisión y QA) y escribe skills y agentes propios; los agentes ejecutan el flujo. Nuevo bloque "Qué hago yo / qué hacen los agentes" (§6.3-A), con solo eso.
2. **Lluc como sujeto** en todos los textos. h2 de Nomads neutro: "Nomads: producto web y móvil (proyecto personal)" / "Nomads: a web and mobile product (personal project)"; los agentes solo aparecen en el callout "Cómo lo construyo" (§6.4).
3. **Ejemplo de tarea**: #25 → PR #27 → #29 (encolada por un agente) → PR #31, filtros de búsqueda en web, API y app (§6.3-D), verificado con gh. Se descarta #46 porque viene de la auditoría de seguridad. La duración (59 min) es un dato secundario.
4. **Hero**: el lead empieza por Software Engineer en Dingus desde 07/2022 y el stack acreditado (Python, Django, Flask, React, JavaScript), y después los agentes. La run card pasa a §6.3-C. "Descargar CV" es un botón sólido igual de visible que "Ver cómo trabajo con IA", y se añade el enlace "Ver experiencia ↓". El retrato ocupa las columnas 9-12 en escritorio.
5. **Modelos y tono**: las familias Claude (Opus, Sonnet, Haiku, Fable) y GPT en Codex aparecen en una sola línea y sin cifras. Se quitan "24/7" y "sin gasto"; queda "automatizaciones programadas que comprueban antes si hay trabajo". Formulación: "configuro y opero equipos de agentes sobre Orca y OpenClaw"; OpenClaw sin detalles.
6. **Orden de la página**: Hero → IA → Experiencia → Nomads → Contacto (§6.1). La numeración de los apartados del documento no cambia.
7. **Código propio**: nueva línea en Experiencia (§6.5, punto 3) con las dos primeras viñetas de Dingus del CV. En IA, la frase sobre Dingus usa la formulación literal del CV ("Claude CLI desde terminal").
8. **Calidad de Nomads**: se priorizan la CI en cada PR y las 32 issues de auditoría cerradas con su PR; los totales de PR e issues pasan a texto pequeño. La cifra de PR sale de la franja de pruebas del hero.
9. **Detalles**: `recluiter` no aparece en la web (se habla de "una skill de selección técnica"); el footer ya no repite lo de los agentes; el chip "Nunca inventar datos" pasa a ser "Fuentes citadas"; "El problema" de Nomads usa la frase literal del README.
10. **§13 resuelta** con los valores por defecto del Tech Lead (§13.1). Quedan como "Necesito del usuario (informe final, no bloquea)": decisiones concretas en Nomads, detalle de OpenClaw, Hitt Group, disponibilidad y el PDF del CV (§13.2).

**Tests y comprobaciones actualizados por esta ronda**: `portfolio.spec.ts` (lead con Dingus, enlace "Ver experiencia" y orden de secciones), `ai.spec.ts` (enlaces #25/#27/#29/#31 y vocabulario prohibido) y `check-links.mjs` (`nomads/issues/25` y `nomads/pull/31` en lugar de #43 y #56).

---

## Punto de control final de diseño (2026-12-11, `senior-product-designer`)

Revisado sobre `d5ed78d` (bloques 1-8). **Veredicto: Changes required before merge.** Son correcciones pequeñas, sin bloqueos de diseño. Producto: web.

**Evidencia usada.** Capturas y vídeos de QA (CP3), más capturas propias del `dist/` de `d5ed78d` servido en local con Chromium/Playwright: ES y EN reales a 390 y 1440 px, claro y oscuro, secciones a 390 px y 404 a 390 px. **No verificado:** Safari/Firefox, lector de pantalla real, zoom al 200 % y `forced-colors` (solo hay una traza del Developer).

### Validación por sección

| Sección | Estado | Nota |
| --- | --- | --- |
| §0 Reglas duras | CONFORME en la web y el handoff | El HTML de `/`, `/en` y `/404` no contiene datos de infraestructura ni vocabulario prohibido. El nombre de la comprobación interna se eliminó de la documentación y la PR (C-1). |
| §4 Sistema visual | CONFORME | Papel y tinta, una sola señal coral y teal solo para Codex y CI. Bricolage, Inter y mono. Retrato sobre blanco en ambos temas (UI-007 resuelto). |
| §5 Movimiento | CONFORME | Vídeos de secuencias, captura con movimiento reducido y E2E `motion.spec.ts`. |
| §6.1 Header y menú | CONFORME | Orden IA · Experiencia · Nomads · Contacto. ES/EN segmentado, tema, menú numerado con CV y email. Foco naranja visible. |
| §6.2 Hero | CONFORME | El h1, el retrato, el lead (empieza por Dingus) y «Descargar CV» sólido caben en el primer viewport a 1440, 390 y 320 px, en ES y EN. Solo hay un `.btn--signal`. |
| §6.3 IA | CONFORME | Bloques A-F y flujo de 7 nodos con Claude y Codex como texto. Las desviaciones aceptadas en CP2 (3 tarjetas de capacidades, cierre abreviado) están en §14. |
| §6.4 Nomads | CONFORME | Proyecto único, h2 neutro, aviso de demo junto al CTA, 32 auditorías destacadas y totales en texto pequeño. |
| §6.5 Experiencia | CONFORME | Sobre mí → Puesto → Caso → Código propio → Stack. Mantiene las anclas. |
| §6.6 Contacto y footer | CONFORME tras C-3 | El email ocupa una línea a 360, 390 y 1440 px; a 320 px no hay scroll horizontal. El footer es conforme. |
| §6.7 404 | CONFORME | Es bilingüe por diseño (UI-008): un h1 ES, bloque `lang="en"` y dos acciones. La observación de QA no es un defecto. |
| §6.8 SEO/OG | CONFORME | El CI y los checks están en verde según el Developer; no se ha revalidado visualmente la OG. |
| §7 Responsive y a11y | CONFORME con límites | No hay overflow horizontal a 320, 390 y 1440 px. El foco es visible. Quedan sin verificar el zoom al 200 % y el lector de pantalla. |
| §10 Tests | CONFORME | 47 E2E y CI en verde (dato del Developer). |
| §11 / §14 Evidencia | CONFORME tras C-4/C-5 | Se regeneró la matriz EN abriendo `/en/` y comprobando `lang="en"`; la comparación antes/después está enlazada desde la PR. La altura tiene un solo método y objetivo decidido. |
| UI-006 Altura móvil | DESVIACIÓN (aceptable con decisión explícita) | Ver la valoración más abajo. |

### Correcciones obligatorias antes de publicar

- **C-1 (reviewer) · handoff.** Quitar el nombre del script interno de comprobación del Tech Lead en §9, §10.3 y §14, y en cualquier otra documentación o descripción de la PR. Sustituirlo por «la comprobación completa previa al merge».
  **Criterio:** una búsqueda del nombre del script interno en el repositorio, salvo el informe de auditoría existente en `main`, no devuelve resultados.
- **C-2 (reviewer) · `package-lock.json`.** Restaurarlo exactamente desde `origin/main`; no se añaden dependencias.
  **Criterio:** `git diff origin/main -- package-lock.json` vacío. `npm ci` y build en verde.
- **C-3 (P2, defecto verificado) · `src/styles/contact.css:25-33` (`.contact-panel__email`).** `clamp(1.5rem, 0.9rem + 3.6vw, 4rem)` da unos 28 px a 390 px, y el ancho útil del panel (unos 286 px) no basta. Hay que bajar el mínimo y la pendiente (orientación: `clamp(1.1875rem, 0.25rem + 4.8vw, 4rem)`) y meter la flecha `↗` en un `inline-block` para que solo ella pueda pasar a la línea siguiente. `overflow-wrap: anywhere` se mantiene como red de seguridad.
  **Criterio:** a 360, 390 y 1440 px, el texto «lluc.bosch@gmail.com» ocupa una sola línea (`Range.getClientRects().length === 1` sobre el nodo de texto). A 320 px no hay scroll horizontal. En escritorio el tamaño no cambia visiblemente (≤ 4rem).
- **C-4 (evidencia) · capturas de QA.** En `capture.mjs`, `newPage()` usa siempre la URL raíz, así que ninguna captura «en-*» es de `/en` (alturas idénticas a ES: 16 980). Hay que repetir las capturas EN con `/en` (viewport, página completa y secciones, a 390 y 1440 px, claro y oscuro) y enlazarlas en la PR.
  **Criterio:** las capturas EN muestran «See how I work with AI» y EN activo.
- **C-5 (evidencia) · §14.** Cerrar las casillas abiertas y registrar una única medición con `document.documentElement.scrollHeight` en Chromium a 390 px después de recorrer la página. El Tech Lead acepta la desviación de UI-006, revisa el objetivo a ≤ 17 000 px y deja recortes adicionales para una issue posterior.

### Opcionales (issues posteriores, no bloquean)

- **O-1 (P3) · Reducir la altura a 390 px.** Sin quitar contenido requerido, el ahorro estimado es de unos 1 000-1 300 px:
  - (a) Quitar los chips de stack de la tarjeta «Puesto», porque repiten el bloque Stack y la línea de código propio (unos 190 px).
  - (b) Fusionar la tarjeta «Comprobaciones antes y después del despliegue» con el tile «CI en cada PR», que dicen lo mismo, y conservar los enlaces al README y a la PR #114 (unos 330 px).
  - (c) Compactar los nodos de arquitectura en móvil a una lista sin tarjeta por nodo dentro de cada capa (unos 350 px).
  - (d) Reducir en móvil el padding vertical de los bloques de la sección IA en un paso de escala de espaciado (unos 200-300 px).
- **O-2 (P3) · 404 localizada.** Con una regla de Vercel para `/en/*` se podría servir una 404 solo en inglés. Requiere tocar `vercel.json` (hoy «sin cambios»), así que lo decide el Tech Lead.
- **O-3 (P3) · 404.** La página lleva `canonical` a `/404` aunque es `noindex`. Valorar retirarlo si `check-seo` lo permite.
- **O-4 (P3) · Email de contacto.** La flecha `↗` sugiere un enlace externo en un `mailto:`. Valorar `→`.

### Prompt para el agente de desarrollo (punto de control final)

```text
Trabaja en la rama del issue #12. Lee entero `design-plans/2026-12-rediseno-portfolio.md`, en especial la sección final «Punto de control final de diseño (2026-12-11)», antes de editar. Aplica en orden las correcciones obligatorias C-1 a C-5 con sus criterios de aceptación. No cambies diseño, textos ni tests fuera de ese alcance y no bajes ningún umbral. Las opcionales O-1 a O-4 no se implementan: propón su texto de issue al Tech Lead. Valida `npm run check`, `npm run build`, `npm run check:a11y`, `npm run test:e2e`, `npm run check:links` y `npm run check:lighthouse`, más la comprobación de C-3 a 360, 390 y 1440 px. Rehaz las capturas EN de C-4 con la ruta `/en`. Anota resultados y desviaciones en §14 del handoff y termina con un resumen de archivos cambiados, resultados y bloqueos. Si un criterio no se puede cumplir sin cambiar el diseño, para y pregunta.
```
