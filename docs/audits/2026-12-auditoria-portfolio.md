# PORTFOLIO AUDIT

**Revisión:** 10 de diciembre de 2026. **Alcance:** llucbosch.com (ES/EN), código de este portfolio, repos públicos y demos accesibles sin cuenta. Las rutas públicas responden; el foco está en Proyectos. La comprobación completa previa al merge, ejecutada después de redactar el informe, pasó check, build, accesibilidad, E2E, Lighthouse, Analytics, SEO y enlaces. [Portfolio ES](https://llucbosch.com/) · [Portfolio EN](https://llucbosch.com/en) · [README del portfolio](https://github.com/lluc898/portfolio).

**Veredicto review-portfolio:** **Bueno pero mejorable (77/100; confianza media).** Hay experiencia profesional visible, una propuesta clara y dos casos con código y evidencia; Nomads, el caso que mejor demuestra hoy amplitud técnica y trabajo iterativo, aún no aparece. No hice inspección visual/screenshot manual en distintos viewports; sí pasaron los E2E de Playwright de escritorio/móvil, incluido menú móvil y cambio ES/EN. La valoración estética de escritorio/móvil se limita al HTML/CSS y las capturas públicas.

## Score

**77/100**

**Nivel:** Bueno pero mejorable

| Área | Puntos | Máximo | Evidencia y confianza |
| --- | ---: | ---: | --- |
| Contenido | 21 | 25 | Rol, sector, experiencia y forma de trabajo visibles; faltan resultados con medidas y preferencias de búsqueda. Confianza media. [Portfolio ES](https://llucbosch.com/) |
| Evidencia técnica | 16 | 20 | Código, README, CI, capturas y casos de integración; faltan métricas de impacto. Confianza media. [README](https://github.com/lluc898/portfolio) |
| Proyectos | 12 | 20 | Neon y Futmondo aportan evidencia técnica sólida; Nomads no figura. Confianza media. [Proyectos](https://llucbosch.com/#proyectos) |
| UX / navegación | 8 | 10 | CTA de CV, contacto y proyectos; navegación ES/EN y responsive definidos en código. No comprobé teclado ni viewports visualmente. Confianza media. [Portfolio](https://llucbosch.com/) · [CSS responsive](https://github.com/lluc898/portfolio/blob/main/src/styles/global.css#L1439-L1648) |
| Diseño visual | 8 | 10 | Jerarquía y galería consistentes en el código; valoración visual limitada al HTML/CSS y capturas del repo. Confianza baja-media. [Portfolio](https://llucbosch.com/) |
| Profesionalidad / credibilidad | 8 | 10 | Experiencia desde 2022, casos concretos y límites declarados en proyectos. Faltan resultados profesionales medibles. Confianza media. [Experiencia](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L115-L240) |
| Conversión / contacto | 4 | 5 | Email, LinkedIn, GitHub, CV descargable y CTA. No comprobé el contenido del PDF. Confianza media. [Hero y contacto](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L55-L95) |

## TL;DR

- La primera pantalla deja claro quién es Lluc, su rol, el sector hotelero y el trabajo con IA; ofrece CTA a proyectos, CV y contacto. [Portfolio](https://llucbosch.com/) · [Hero fuente](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L55-L95)
- Neon y Futmondo no parecen tutoriales triviales al revisar sus repos: hay producto full-stack con reglas de precio en servidor, y bot con integración, scheduler, pruebas y CI. [Neon README](https://github.com/lluc898/neonweb/blob/main/README.md) · [Futmondo README](https://github.com/lluc898/futmondojobs/blob/main/README.md)
- Nomads aporta mejor evidencia pública de alcance y proceso de ingeniería amplio, pero su web contiene datos de un entorno de pruebas. Si se enlaza, debe identificarse como demo de pruebas y priorizar el código/documentación como prueba. [Nomads README](https://github.com/lluc898/nomads/blob/main/README.md) · [demo](https://viajes.llucbosch.com) · [issue #4](https://github.com/lluc898/portfolio/issues/4)
- Recomendación: **Nomads destacado**, **Neon secundario**, **Futmondo secundario con una precisión sobre su carácter no oficial**. No recomiendo retirar ninguno con la evidencia revisada.
- No atribuir métricas ni resultados comerciales: el impacto observable es cualitativo y no hay medidas fiables en las fuentes. [Neon](https://github.com/lluc898/neonweb/blob/main/README.md) · [Futmondo](https://github.com/lluc898/futmondojobs/blob/main/README.md) · [Nomads](https://github.com/lluc898/nomads/blob/main/README.md)

## FIRST IMPRESSION

**Bueno.** La portada presenta nombre, “Software Engineer”, trabajo web para el sector hotelero e integración de IA, con accesos reconocibles a proyectos, CV, email y LinkedIn. El panel “Engineering index” le da personalidad, aunque sus etiquetas describen dominios de trabajo más que resultados. [Portfolio](https://llucbosch.com/) · [Hero en código](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L55-L109)

### Lo que transmite actualmente

Profesional de software con experiencia laboral desde 2022, perfil full-stack y contexto de tecnología hotelera; también presenta el desarrollo asistido por IA como método de trabajo. La experiencia, la colaboración con sistemas de terceros y un caso profesional anonimizado ayudan a que no parezca un portfolio de estudiante. [Perfil y experiencia](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L115-L240)

### Lo que debería transmitir

Lo mismo, con Nomads como caso principal para que el visitante vea decisiones, alcance multi-plataforma y prácticas de verificación respaldadas por documentación pública. Los otros proyectos pueden seguir demostrando variedad como casos secundarios. Nomads debe etiquetarse como proyecto personal y demo de pruebas, no como producto validado comercialmente. [Nomads README](https://github.com/lluc898/nomads/blob/main/README.md) · [demo](https://viajes.llucbosch.com) · [issue #4](https://github.com/lluc898/portfolio/issues/4)

## RECRUITER TEST

| Pregunta | Resultado |
| --- | --- |
| ¿Quién es? | ✅ Nombre y rol en el hero. [Portfolio](https://llucbosch.com/) |
| ¿Qué hace? | ✅ Desarrollo web de backend a frontend y sector hotelero. [Portfolio](https://llucbosch.com/) |
| ¿Qué experiencia tiene? | ✅ Cargo, empresa y fecha de inicio visibles. [Experiencia](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L139-L183) |
| ¿Qué tecnologías domina? | ⚠️ Se ve uso de tecnologías y contextos; “dominio” profundo requiere validación en entrevista. [Stack](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L192-L240) |
| ¿Qué proyectos ha hecho? | ✅ Dos casos personales y uno profesional anonimizado; Nomads falta. [Proyectos](https://llucbosch.com/#proyectos) |
| ¿Qué impacto ha generado? | ⚠️ Hay resultados funcionales y eliminación de pasos manuales descritos, pero no métricas de impacto verificadas. [Futmondo](https://github.com/lluc898/futmondojobs/blob/main/README.md) · [caso profesional](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L470-L525) |
| ¿Cómo contactarlo? | ✅ Email, LinkedIn, GitHub y descarga del CV. [Contacto](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L555-L605) |

## LO MEJOR

1. El hero comunica rol, sector, especialización y desarrollo asistido por IA, además de exponer CV y contacto sin obligar a recorrer la página. [Portfolio](https://llucbosch.com/) · [Fuente](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L55-L95)
2. Los casos siguen problema → solución → decisiones → estado/evidencia, no solo una lista de tecnologías. [Neon y Futmondo](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L240-L466)
3. Neon tiene un problema de producto comprensible y decisiones técnicas comprobables en el README: configurador, catálogo, checkout, administración, generación EPS y recálculo de precio en servidor. El README advierte que el checkout aún no cobra. [Neon README](https://github.com/lluc898/neonweb/blob/main/README.md)
4. Futmondo ofrece repo público con capturas, CI y pruebas automatizadas; el README distingue el beneficio cualitativo de métricas no medidas y avisa que depende de endpoints no oficiales. [Futmondo README](https://github.com/lluc898/futmondojobs/blob/main/README.md) · [CI](https://github.com/lluc898/futmondojobs/actions/workflows/ci.yml)
5. El portfolio mantiene español e inglés en los mismos componentes y declara navegación por teclado, foco, movimiento reducido, accesibilidad y comprobaciones automatizadas en su README. Esto describe intención y checks del repo, no sustituye inspección visual/manual. [README portfolio](https://github.com/lluc898/portfolio) · [código ES/EN](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L1-L54)

## CRÍTICO

No veo un problema crítico que obligue a abandonar el portfolio: la experiencia y los medios de contacto son fáciles de localizar. [Portfolio](https://llucbosch.com/)

## IMPORTANTE

- **Nomads aún no está representado.** El portfolio ordena Neon como caso 01 y Futmondo como caso 02; el README de Nomads describe web y app Expo dentro de un monorepo, contratos compartidos, PostgreSQL/Drizzle, pruebas y CI. Incorporarlo primero ampliaría la evidencia técnica visible. [Orden actual](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L240-L350) · [Nomads README](https://github.com/lluc898/nomads/blob/main/README.md#L65-L101) · [CI](https://github.com/lluc898/nomads/blob/main/.github/workflows/ci.yml)
- **La demo de Nomads es un entorno de pruebas.** En visita pública sin sesión aparecen datos de prueba (incluidas tarjetas creadas por “QA owner” y fechas futuras); la issue de origen también avisa que es entorno de pruebas. Si se enlaza, mostrar aviso junto al enlace, conservar acceso al repo y no describirlo como evidencia de adopción. [Demo](https://viajes.llucbosch.com) · [issue #4](https://github.com/lluc898/portfolio/issues/4)
- **Futmondo necesita una advertencia visible sobre dependencia externa.** Su README dice que es un proyecto comunitario no oficial y que Futmondo no ofrece esos endpoints como API pública estable; esta limitación no aparece en el portfolio. Aclararla reduce el riesgo de prometer continuidad no garantizada. [Portfolio actual](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L334-L466) · [README del bot](https://github.com/lluc898/futmondojobs/blob/main/README.md)

**Mejoras encoladas** (duplicados comprobados; el límite diario aceptó ambas):

| Issue | Título | Prioridad | Impacto | Sección |
| --- | --- | --- | --- | --- |
| [#5](https://github.com/lluc898/portfolio/issues/5) | Incorporar Nomads como proyecto destacado | Alta | Hace visible el caso de mayor amplitud técnica; incluye aviso de demo de pruebas y fuentes para cada afirmación. | Proyectos |
| [#6](https://github.com/lluc898/portfolio/issues/6) | Matizar la presentación del bot Futmondo | Media | Explicita dependencia de API no oficial/inestable para que el lector entienda el límite operativo. | Proyectos / Futmondo |

## RECOMENDADO

- Mantener el aviso de Neon sobre pagos y automatización de emails pendientes: es un límite concreto y hoy ya se declara. No tratar la demo como tienda con pagos funcionales. [Portfolio](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L301-L309) · [Neon README](https://github.com/lluc898/neonweb/blob/main/README.md)
- Añadir evidencia del proceso con agentes/skills solo al nivel que el repo público de Nomads y sus PRs respalden. La documentación y PRs muestran cambios iterativos, CI y revisiones; no permiten inferir por sí solos productividad individual ni resultados laborales. [Nomads issue #42](https://github.com/lluc898/nomads/issues/42) · [PR #55](https://github.com/lluc898/nomads/pull/55) · [CI](https://github.com/lluc898/nomads/blob/main/.github/workflows/ci.yml)

### Mejoras de prioridad baja

- **(3)** Pedir y añadir métricas verificables a proyectos/experiencia solo cuando Lluc las facilite. [Portfolio](https://llucbosch.com/) · [Necesito del usuario](#necesito-del-usuario)
- **(6)** Mantener claro que Neon no procesa todavía pagos online y no presentar la compra como end-to-end. [Neon README](https://github.com/lluc898/neonweb/blob/main/README.md)
- **(7)** Conservar capturas anonimizadas del bot y enlazar repo/CI para que el recruiter pueda evaluar un bot privado sin acceder al servicio. [README Futmondo](https://github.com/lluc898/futmondojobs/blob/main/README.md)
- **(9)** Añadir disponibilidad/modalidad objetivo solo si Lluc quiere publicarlas. [Portfolio](https://llucbosch.com/)
- **(10)** Validar visualmente móvil/teclado/contraste en QA antes de una futura modificación de interfaz; aquí solo comprobé el código responsive. [CSS](https://github.com/lluc898/portfolio/blob/main/src/styles/global.css#L1439-L1648)

## INFORMACIÓN QUE FALTA

### Alta prioridad

- Métricas que Lluc pueda sostener públicamente: volumen/usuarios, resultados, tiempos, calidad o escala. No añadir cifras sin que las facilite y valide el usuario. [READMEs de Neon y Futmondo](https://github.com/lluc898/futmondojobs/blob/main/README.md)
- En Nomads, cuál fue exactamente la contribución individual de Lluc frente al trabajo de otras personas/agentes, qué partes puede enseñar y si quiere presentar el proyecto por nombre. Los materiales públicos revisados demuestran cambios y proceso del repo, no autoría exclusiva de cada componente. [Historial de PR](https://github.com/lluc898/nomads/pulls?q=is%3Apr+is%3Amerged) · [issue #4](https://github.com/lluc898/portfolio/issues/4)

### Media prioridad

- Puestos objetivo, modalidad (remoto/híbrido/presencial) y disponibilidad, si desea publicarlos. El sitio muestra ubicación España pero no preferencias de búsqueda. [Portfolio](https://llucbosch.com/)
- Autorización para nombrar públicamente la empresa/proyecto de Neon y atribuir responsabilidad/alcance exactos, si el copy requiere más detalle. El README y el portfolio describen el producto, pero no establecen por sí solos relación laboral, ventas ni resultado comercial de Lluc. [Neon README](https://github.com/lluc898/neonweb/blob/main/README.md) · [caso Neon](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L240-L332)

### Necesito del usuario

- Métricas verificables de usuarios, pedidos, tiempos, disponibilidad, escala o resultado para cada proyecto, si existen y se pueden compartir. No se inventan cifras.
- Confirmación del rol, decisiones y autoría específica de Lluc en Nomads; si autoriza presentar su equipo/flujo de agentes y con qué descripción.
- Contexto/permiso para precisar responsabilidad y resultado comercial en Neon.
- Preferencias laborales públicas: puestos, modalidad y disponibilidad, si desea incluirlas.

### No revisado

- Perfil/pinned repos de GitHub, contenido del PDF del CV, checkout con pago, panel autenticado de Neon, bot privado de Futmondo y flujos autenticados/app móvil de Nomads.
- Accesibilidad con lector de pantalla y mediciones de contraste.
- Lighthouse ejecutado por la comprobación completa solo verifica el build local; no revisé Core Web Vitals o SEO en buscadores de producción.
- SEO de producción y metadatos sociales, incluidos Open Graph, Twitter Cards y hreflang.
- Coherencia editorial entre las versiones ES/EN más allá de que ambas estén implementadas en el código.
- Encaje del portfolio con ofertas concretas mediante el recruiter test; no comparé el perfil con vacantes objetivo.
- Impacto de mercado, usuarios activos, ventas, volúmenes o contribución individual que no estén documentados en las fuentes.

## INFORMACIÓN QUE SOBRA

No detecté contenido claramente perjudicial que deba retirarse. El “Engineering index” es decorativo/descriptivo, pero no compite con el rol, el texto del hero o las CTA; su utilidad es más de carácter que de evidencia. [Hero publicado](https://llucbosch.com/) · [Fuente](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L55-L109)

## PROYECTOS

### Neon Led Spain — **8.0/10 · Portfolio project**

| Dimensión | Nota / 10 | Observación |
| --- | ---: | --- |
| Problema | 9 | Personalización, preview y precio antes de comprar. [README](https://github.com/lluc898/neonweb/blob/main/README.md) |
| Complejidad | 8 | Configurador, ecommerce, reglas de precio, backoffice, archivos y EPS. [README](https://github.com/lluc898/neonweb/blob/main/README.md) |
| Calidad técnica | 8 | Precio recalculado en servidor; administración con 2FA; arquitectura descrita. Es evaluación documental, no auditoría independiente. [README](https://github.com/lluc898/neonweb/blob/main/README.md) |
| UX/UI | 8 | Demo navegable y capturas de configurador/catálogo; no completé una compra ni probé pagos. [Demo](https://neonledspain.llucbosch.com) · [capturas](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L240-L282) |
| Impacto | 5 | Funcionalidad realista, sin evidencia de ventas/usuarios/fabricación; el pago online sigue pendiente. [README](https://github.com/lluc898/neonweb/blob/main/README.md) |
| Explicación | 9 | Presenta problema, solución, decisiones, alcance y pendientes. [Portfolio](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L240-L332) |
| Evidencia | 8 | Repo, README, capturas y demo pública. [Repo](https://github.com/lluc898/neonweb) · [demo](https://neonledspain.llucbosch.com) |
| Presentación | 9 | Galería y CTA a demo/código; estado funcional con límites explícitos. [Portfolio](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L240-L332) |

**Lo bueno:** El README documenta más profundidad de la que sugiere la preocupación inicial: configurador con preview, precio y ficha técnica; catálogo y checkout; administración multiusuario con 2FA; generación de archivos EPS; y validación de precios en servidor. El caso del portfolio enlaza demo, repo y capturas, y explica pagos pendientes. [Neon README](https://github.com/lluc898/neonweb/blob/main/README.md) · [caso](https://llucbosch.com/#proyectos)

**Lo malo:** La ausencia de cobro online y métricas observables reduce evidencia de resultado comercial. No revisé el checkout con envío real ni un panel autenticado. [README](https://github.com/lluc898/neonweb/blob/main/README.md)

**Qué falta:** Resultados de negocio/uso si existen, límites de responsabilidad de Lluc y estado actual de capturas/productos; solicitar esos datos antes de publicarlos. [Portfolio](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L301-L309)

**Qué cambiaría:** Mantener como proyecto secundario y conservar el aviso de funcionalidades pendientes. Evitar retirarlo: código, demo, capturas y decisiones técnicas verificables exceden el patrón landing/tutorial. [Repo](https://github.com/lluc898/neonweb) · [demo](https://neonledspain.llucbosch.com)

### Futmondo Telegram Bot — **7.6/10 · Portfolio project**

| Dimensión | Nota / 10 | Observación |
| --- | ---: | --- |
| Problema | 7 | Reúne consultas y pujas repetidas de una liga en Telegram. [README](https://github.com/lluc898/futmondojobs/blob/main/README.md) |
| Complejidad | 7 | Cliente externo, webhook, acciones por botones, deduplicación y scheduler separado. [README](https://github.com/lluc898/futmondojobs/blob/main/README.md) |
| Calidad técnica | 8 | Tests en varias áreas, errores simulados y CI pública; despliegue Docker documentado. [Tests](https://github.com/lluc898/futmondojobs/tree/main/tests) · [CI](https://github.com/lluc898/futmondojobs/actions/workflows/ci.yml) |
| UX/UI | 7 | Capturas recreadas de Telegram muestran mercado, puja y finanzas; no hay demo operable porque es un bot privado. [README](https://github.com/lluc898/futmondojobs/blob/main/README.md) |
| Impacto | 6 | El README dice que se utiliza en una liga y quita pasos manuales, sin cifras medidas. [README](https://github.com/lluc898/futmondojobs/blob/main/README.md) |
| Explicación | 9 | README y caso explican necesidad, arquitectura, acciones y límites. [Portfolio](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L334-L466) |
| Evidencia | 9 | Repo público, capturas, CI enlazada y uso real declarado. [Repo](https://github.com/lluc898/futmondojobs) · [CI](https://github.com/lluc898/futmondojobs/actions/workflows/ci.yml) |
| Presentación | 8 | Capturas y links a código/CI, pero falta la advertencia de integración no oficial en el portfolio. [Portfolio](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L334-L466) · [README](https://github.com/lluc898/futmondojobs/blob/main/README.md) |

**Lo bueno:** No es solo un bot que responde comandos: hay operaciones de puja/venta, protecciones de webhook, procesos programados, separación de scheduler y aplicación, pruebas y CI. El README deja claro que la mejora reportada es cualitativa y no una métrica. [README](https://github.com/lluc898/futmondojobs/blob/main/README.md) · [Tests](https://github.com/lluc898/futmondojobs/tree/main/tests)

**Lo malo:** Depende de endpoints de Futmondo no publicados como API estable; el portfolio no lo explicita. Tampoco es posible que un recruiter use el bot privado sin acceso. [README](https://github.com/lluc898/futmondojobs/blob/main/README.md) · [Portfolio](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L334-L466)

**Qué falta:** Contribución individual exacta y si el bot sigue operativo. La fuente describe el proyecto, no permite comprobar continuidad sin credenciales. [README](https://github.com/lluc898/futmondojobs/blob/main/README.md)

**Qué cambiaría:** Mantener como secundario y añadir la advertencia de dependencia/no oficial. Capturas, repo y pruebas sí aportan evidencia; no recomiendo retirarlo por apariencia. [README](https://github.com/lluc898/futmondojobs/blob/main/README.md)

### Nomads — **7.8/10 · Portfolio project (recomendado destacado, con caveat de demo)**

| Dimensión | Nota / 10 | Observación |
| --- | ---: | --- |
| Problema | 8 | Producto de viajes que facilita encontrar compañeros, organizar el viaje y reservar directamente con proveedores. [README](https://github.com/lluc898/nomads/blob/main/README.md) · [demo](https://viajes.llucbosch.com) |
| Complejidad | 9 | Monorepo pnpm/Turborepo, web Next.js, app Expo, API/cliente compartidos, PostgreSQL/Drizzle, auth e i18n. [README](https://github.com/lluc898/nomads/blob/main/README.md#L65-L101) |
| Calidad técnica | 9 | CI para lint, tipos, tests y build; API-client y contratos compartidos; E2E Playwright documentados. [README](https://github.com/lluc898/nomads/blob/main/README.md#L160-L185) · [workflow](https://github.com/lluc898/nomads/blob/main/.github/workflows/ci.yml) |
| UX/UI | 8 | La portada pública permite entender el producto; lectura anónima muestra contenido de prueba. No valoré flujos autenticados ni app nativa. [Demo](https://viajes.llucbosch.com) |
| Impacto | 4 | No hay evidencia revisada de uso comercial; los datos de la demo son de test. [Demo](https://viajes.llucbosch.com) · [issue #4](https://github.com/lluc898/portfolio/issues/4) |
| Explicación | 7 | README/docs explican arquitectura, instalación y decisiones; falta un caso que delimite la contribución individual. [README](https://github.com/lluc898/nomads/blob/main/README.md) · [docs](https://github.com/lluc898/nomads/tree/main/docs) |
| Evidencia | 9 | Repo con historial de PR, issues, auditorías y CI; PRs recientes dejan rastro de cambios concretos. [PRs](https://github.com/lluc898/nomads/pulls?q=is%3Apr+is%3Amerged) · [CI](https://github.com/lluc898/nomads/actions) |
| Presentación | 8 | Repo documentado y demo pública, pero esta debe rotularse como pruebas y no como producto validado. [README](https://github.com/lluc898/nomads/blob/main/README.md) · [demo](https://viajes.llucbosch.com) |

**Lo bueno:** La documentación pública confirma app web y app móvil en un monorepo; contratos y esquemas compartidos, Postgres/Drizzle, Vitest/Playwright y CI en PR. El historial incluye validación de respuestas compartidas y E2E tras despliegue. [README](https://github.com/lluc898/nomads/blob/main/README.md) · [PR #106](https://github.com/lluc898/nomads/pull/106) · [PR #114](https://github.com/lluc898/nomads/pull/114)

La auditoría de seguridad pública documenta revisión por rondas y hallazgos en issues; la PR #55 añade el informe. No lo resumo como “40 bugs corregidos”: la evidencia consultada enumera hallazgos concretos y acredita proceso, no resultados de negocio. [Informe](https://github.com/lluc898/nomads/blob/main/docs/audits/2026-12-auditoria-seguridad-bugs.md) · [PR #55](https://github.com/lluc898/nomads/pull/55) · [auditoría de calidad](https://github.com/lluc898/nomads/blob/main/docs/audits/2026-12-auditoria-calidad-eficiencia.md)

**Lo malo:** La demo está sembrada con contenido de pruebas y no acredita adopción/operación comercial. La documentación técnica puede ser abrumadora sin una historia breve de problema, rol, decisión y resultado. [Demo](https://viajes.llucbosch.com) · [README](https://github.com/lluc898/nomads/blob/main/README.md)

**Qué falta:** Autoría y ownership exactos de Lluc, métricas/contexto de uso real, decisiones que lideró y permiso para atribuir un rol/equipo de agentes específico. Las fuentes públicas demuestran cambios y proceso del repo, no todos esos datos personales. [Historial PR](https://github.com/lluc898/nomads/pulls?q=is%3Apr+is%3Amerged) · [CI](https://github.com/lluc898/nomads/blob/main/.github/workflows/ci.yml)

**Qué cambiaría:** Destacar Nomads por amplitud y evidencia técnica, describiéndolo como proyecto personal/en evolución. Usar código, README y PRs como evidencia primaria; ofrecer la web como “demo pública de pruebas” con aviso junto al enlace. No atribuir usuarios, impacto comercial u ownership no documentados. [README](https://github.com/lluc898/nomads/blob/main/README.md) · [demo](https://viajes.llucbosch.com) · [issue #4](https://github.com/lluc898/portfolio/issues/4)

## TECH STACK

### Bien presentado

El stack profesional está agrupado por backend, frontend, datos y herramientas; el caso de IA tiene sección propia y experiencia. Los proyectos asocian tecnologías al trabajo demostrado, no a barras de porcentaje. [Stack e IA](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L525-L555) · [Experiencia](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L139-L240)

### Problemas

La sección enumera tecnologías usadas, pero una lista no acredita profundidad por sí sola. La entrevista debería preguntar por decisiones y ownership. [Stack](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L525-L555)

### Qué eliminaría

Nada claramente sobrante. No recomendaría añadir tecnologías por completar el inventario; el stack actual está acotado y agrupado. [Stack](https://llucbosch.com/#stack)

### Qué destacaría

Integraciones, backend/frontend y flujos de desarrollo con verificación, siempre como uso respaldado y no “dominio” sin más. Nomads puede ilustrar arquitectura y cambios concretos si Lluc confirma su contribución. [Portfolio](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L192-L240) · [Nomads README](https://github.com/lluc898/nomads/blob/main/README.md)

## UX/UI

### Navegación

Hay secciones de perfil, experiencia, proyectos, stack, IA y contacto, junto a enlaces a CV, correo y perfiles profesionales. Responsive y menú móvil están definidos en CSS/código; no hice navegación real con teclado o lector de pantalla. [Secciones](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L55-L95) · [CSS](https://github.com/lluc898/portfolio/blob/main/src/styles/global.css#L1439-L1648)

### Tipografía

El README declara Inter Variable y JetBrains Mono Variable; se usan como tipografía de lectura y etiquetas técnicas. Sin revisión visual en navegador, no doy por comprobados contraste/tamaño en cada pantalla. [README](https://github.com/lluc898/portfolio) · [CSS](https://github.com/lluc898/portfolio/blob/main/src/styles/global.css)

### Layout

El código adapta hero, galerías y detalles mediante breakpoints; la galería de Futmondo pasa a tres columnas en escritorio ancho y el contenido se apila en vista estrecha. Esto acredita reglas responsive, no una prueba visual de ausencia de overflow. [Breakpoints](https://github.com/lluc898/portfolio/blob/main/src/styles/global.css#L1439-L1646)

### Color

La hoja define tokens y temas, pero no medí contraste con herramientas en producción. [Global CSS](https://github.com/lluc898/portfolio/blob/main/src/styles/global.css)

### Animaciones

El README declara soporte `prefers-reduced-motion`; se mantiene como afirmación documentada del repo, sin comprobación manual de cada interacción. [README](https://github.com/lluc898/portfolio) · [CSS](https://github.com/lluc898/portfolio/blob/main/src/styles/global.css#L1648-L1660)

### Mobile

La versión móvil está contemplada mediante breakpoints y layouts apilados. Los E2E de la comprobación completa cubrieron el menú móvil y los recorridos principales en desktop/móvil; no hice inspección visual/screenshot manual del layout en anchuras móvil/tablet ni afirmo que no haya defectos visuales. [E2E](https://github.com/lluc898/portfolio/tree/main/tests/e2e) · [CSS](https://github.com/lluc898/portfolio/blob/main/src/styles/global.css#L1439-L1646)

## CREDIBILIDAD

### Evidencia fuerte

- Experiencia profesional y herramientas contextualizadas en el portfolio. [Experiencia](https://llucbosch.com/#experiencia)
- Neon: repo público, documentación, demo, capturas y reglas de precio/estado de pago transparentes. [Repo](https://github.com/lluc898/neonweb) · [demo](https://neonledspain.llucbosch.com)
- Futmondo: repo, capturas, tests, CI y limitación del servicio externo documentados. [Repo](https://github.com/lluc898/futmondojobs) · [README](https://github.com/lluc898/futmondojobs/blob/main/README.md) · [CI](https://github.com/lluc898/futmondojobs/actions/workflows/ci.yml)
- Nomads: docs, issues, PRs y CI con decisiones/cambios contrastables. [Repo](https://github.com/lluc898/nomads) · [PRs](https://github.com/lluc898/nomads/pulls?q=is%3Apr+is%3Amerged) · [auditorías](https://github.com/lluc898/nomads/tree/main/docs/audits)

### Evidencia débil

- Impacto en producción/negocio: no hay métricas revisadas para los tres proyectos. [Neon](https://github.com/lluc898/neonweb/blob/main/README.md) · [Futmondo](https://github.com/lluc898/futmondojobs/blob/main/README.md) · [Nomads](https://github.com/lluc898/nomads/blob/main/README.md)
- Ownership individual detallado de Nomads: no se puede atribuir a Lluc todo el trabajo del repositorio por la mera existencia del historial. [PRs](https://github.com/lluc898/nomads/pulls?q=is%3Apr+is%3Amerged)
- Demo de Nomads: la visita pública muestra datos de prueba; no acredita uso de clientes. [Demo](https://viajes.llucbosch.com) · [issue #4](https://github.com/lluc898/portfolio/issues/4)

### Qué añadiría

Un caso Nomads conciso con rol, límites de autoría, arquitectura, decisiones, pruebas y enlaces fuente. Añadir métricas solo después de recibir datos verificables del usuario. [README Nomads](https://github.com/lluc898/nomads/blob/main/README.md) · [PR #106](https://github.com/lluc898/nomads/pull/106) · [PR #114](https://github.com/lluc898/nomads/pull/114)

## HIRING MANAGER VERDICT

**Sí, con reservas.** La experiencia profesional, el caso de integración hotelera y los proyectos con README/código/tests dan razones para una entrevista. Para decidir nivel/ownership preguntaría por decisiones personales, resultado y escala; no existe suficiente evidencia de métricas y no se debe inferir seniority solo del stack. [Experiencia/caso](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L139-L240) · [Neon](https://github.com/lluc898/neonweb) · [Futmondo](https://github.com/lluc898/futmondojobs) · [Nomads](https://github.com/lluc898/nomads)

## TOP 10 CAMBIOS

1. **Destacar Nomads con un caso de estudio enlazado a evidencia y demo rotulada como pruebas** (issue #5, alta). [README](https://github.com/lluc898/nomads/blob/main/README.md) · [demo](https://viajes.llucbosch.com)
2. **Aclarar carácter no oficial y dependencia de endpoints de Futmondo** (issue #6, media). [README](https://github.com/lluc898/futmondojobs/blob/main/README.md)
3. Pedir y añadir métricas verificables a proyectos/experiencia, cuando Lluc las facilite. [Portfolio](https://llucbosch.com/) · [Necesito del usuario](#necesito-del-usuario)
4. Delimitar en Nomads trabajo individual y trabajo compartido/agentes antes de redactar atribuciones. [PRs](https://github.com/lluc898/nomads/pulls?q=is%3Apr+is%3Amerged)
5. Mostrar explícitamente “demo de pruebas” junto al enlace Nomads para que la web no sugiera validación de mercado. [Demo](https://viajes.llucbosch.com) · [issue #4](https://github.com/lluc898/portfolio/issues/4)
6. Mantener claro que Neon no procesa todavía pagos online y no presentar la compra como end-to-end. [Neon README](https://github.com/lluc898/neonweb/blob/main/README.md)
7. Conservar capturas anonimizadas del bot y enlazar repo/CI para que el recruiter pueda evaluar un bot privado sin acceder al servicio. [README Futmondo](https://github.com/lluc898/futmondojobs/blob/main/README.md)
8. Si se recibe autorización/contexto, describir con más precisión el alcance personal en Neon y los proyectos. [Portfolio](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L240-L466)
9. Añadir disponibilidad/modalidad objetivo solo si Lluc quiere publicarlas. [Portfolio](https://llucbosch.com/)
10. Validar visualmente móvil/teclado/contraste en QA antes de una futura modificación de interfaz; aquí solo comprobé el código responsive. [CSS](https://github.com/lluc898/portfolio/blob/main/src/styles/global.css#L1439-L1648)

## QUICK WINS

1. Añadir Nomads como primer caso y enlazar README/PRs; mostrar la web solo con aviso de entorno de pruebas (issue #5). [README](https://github.com/lluc898/nomads/blob/main/README.md) · [demo](https://viajes.llucbosch.com)
2. Añadir al copy de Futmondo que es un proyecto comunitario no oficial dependiente de endpoints no estables (issue #6). [README](https://github.com/lluc898/futmondojobs/blob/main/README.md)
3. Mantener el aviso actual de pagos/emails pendientes en Neon. [Caso](https://github.com/lluc898/portfolio/blob/main/src/components/PortfolioPage.astro#L301-L309)
4. Pedir al usuario una cifra verificable por proyecto antes de escribir resultados cuantitativos. [Necesito del usuario](#necesito-del-usuario)
5. Confirmar con Lluc la contribución exacta a Nomads antes de atribuir ownership/decisiones. [Historial PR](https://github.com/lluc898/nomads/pulls?q=is%3Apr+is%3Amerged)

## PRIORIDAD FINAL

### Esta semana

- Issue [#5 — Incorporar Nomads como proyecto destacado](https://github.com/lluc898/portfolio/issues/5), prioridad alta.
- Issue [#6 — Matizar la presentación del bot Futmondo](https://github.com/lluc898/portfolio/issues/6), prioridad media.
- Recopilar rol/ownership y métricas con Lluc antes de publicar afirmaciones de impacto. [Issue de auditoría](https://github.com/lluc898/portfolio/issues/4)

### Después

- Si hay medidas verificables, integrarlas; si no, mantener el relato cualitativo actual. [Neon README](https://github.com/lluc898/neonweb/blob/main/README.md) · [Futmondo README](https://github.com/lluc898/futmondojobs/blob/main/README.md)
- Hacer inspección visual de desktop/móvil y accesibilidad manual antes de cambiar UI. La revisión no la pudo completar. [E2E](https://github.com/lluc898/portfolio/tree/main/tests/e2e)

### Opcional

No retirar Neon ni Futmondo con la evidencia actual. Neon tiene propuesta de producto y decisiones técnicas demostrables; Futmondo tiene integración, pruebas y uso declarado, aunque debe advertirse que depende de un servicio no oficial. Destacar Nomads por evidencia técnica y alcance, con aviso visible de que viajes.llucbosch.com es un entorno de pruebas. [Neon](https://github.com/lluc898/neonweb) · [Futmondo](https://github.com/lluc898/futmondojobs) · [Nomads](https://github.com/lluc898/nomads) · [demo](https://viajes.llucbosch.com)
