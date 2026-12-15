# Optimización del CV para ATS y selección técnica · diciembre de 2026

Trabajo realizado para [Mejorar CV, incidencia #24](https://github.com/lluc898/portfolio/issues/24). Evaluación con la skill Recruiter en modo **solo CV**. Las conclusiones sobre Lluc se basan en el CV y el portfolio de la revisión `bd25fe8`. La documentación externa se usa para comprobar denominaciones oficiales y el funcionamiento de sistemas ATS concretos.

## Evaluación de Recruiter

Lluc desarrolla producto web full-stack en Dingus desde julio de 2022. El perfil presenta Python, Django, Flask y React en el contexto de un motor de reservas, un producto de gestión de canales y la integración Booking–GIATA. El caso de integración describe cómo se aisló la transformación de datos para separar los contratos de ambos proveedores. [Experiencia y alcance](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L55-L119)

En Dingus, el desarrollo con Claude CLI incluye revisión de código y seguridad, pruebas unitarias y validación humana. En ViajerosHub, proyecto personal con Next.js y Expo/React Native, Lluc define las tareas y los criterios de aceptación y configura los controles de CI, revisión y QA. Los agentes implementan el código. [Desarrollo con IA en Dingus](https://github.com/lluc898/portfolio/blob/bd25fe8/CODEX.md#L183-L189) · [Arquitectura de ViajerosHub](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L158-L160) · [Configuración del flujo](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L198-L201) · [Trabajo de los agentes](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L210-L226)

Para una oferta de integraciones hoteleras, Booking–GIATA aporta un ejemplo de sincronización entre proveedores. Para backend Python/Django, el motor de reservas y el diagnóstico de aplicaciones sitúan el stack en el trabajo de producto. Para full-stack, la gestión de canales contextualiza React y Flask. El flujo con Claude CLI da pie a explicar cómo se integra la IA en la entrega de software.

| Mejora aplicada | Efecto en la lectura |
| --- | --- |
| Una columna en el HTML y el PDF, viñetas secuenciales y un bloque por formación. | La extracción conserva la correspondencia entre cargo, fecha, tecnologías y formación. |
| Mapeo, transformación y sincronización de datos. | Se pueden localizar los términos de integración y su aplicación en la consulta de la API de Booking, la adaptación al formato de GIATA y el envío. |
| Viñetas que empiezan con una acción y competencias vinculadas a cada producto. | Se reconoce qué trabajo hizo Lluc y en qué contexto utilizó el stack. |
| Descripción de los flujos de desarrollo con IA en Dingus y ViajerosHub. | Se identifican las prácticas del puesto y la aportación personal a la configuración del proyecto. |
| Nombres oficiales de los certificados junto a sus códigos y URL visible de LinkedIn. | Los nombres y el perfil son reconocibles también en la versión extraída. |

**Filtrado ATS.** La extracción del CV, la búsqueda por términos y las reglas de descarte del formulario son mecanismos distintos. Greenhouse documenta que las columnas, tablas y elementos gráficos pueden causar importaciones parciales. Lever admite PDF y propone comprobar si se puede seleccionar el texto. Una regla configurada para una vacante puede descartar según una respuesta del formulario. Si la oferta exige una tecnología, una duración mínima, una titulación, un idioma o disponibilidad geográfica, compara el requisito con la evidencia y comprueba los campos importados antes de enviar. La prueba de extracción aquí es local. [Formatos de Greenhouse](https://support.greenhouse.io/hc/en-us/articles/200989175-Unsuccessful-resume-parse) · [Extracción en Lever](https://help.lever.co/s/article/Understanding-Resume-Parsing) · [Reglas por vacante en Greenhouse](https://support.greenhouse.io/hc/en-us/articles/203105595-Application-rules-overview)

### Preguntas para preparar una conversación técnica

Cada pregunta indica la evidencia que permitiría evaluar la respuesta. Los ejemplos de señales sirven para preparar una conversación técnica.

| Área | Pregunta | Evidencia que interesa |
| --- | --- | --- |
| Experiencia | ¿Qué cambio entregaste en el motor de reservas? | Necesidad, alcance personal y cómo comprobaste el resultado. |
| Experiencia | ¿Qué funcionalidad construiste en el producto de canales y hoteles? | Usuarios o flujo afectado y aportación concreta al producto. |
| Experiencia | ¿Cómo diagnosticabas un problema en una aplicación existente? | Síntoma, pasos de diagnóstico y verificación del cambio. |
| Experiencia | ¿Cómo cambió tu ámbito de trabajo desde julio de 2022? | Ejemplos fechables de mayor autonomía o responsabilidades. |
| Experiencia | ¿Qué criterio definiste en ViajerosHub y cómo comprobaste que se cumplió? | Issue, PR, criterio concreto y validación personal del resultado. |
| Técnica | ¿Cómo comprobaste el comportamiento de un cambio de backend con Django? | Componentes afectados y comprobaciones acordes al riesgo. |
| Técnica | ¿Qué interfaz de React modificaste y cómo interaccionaba con Flask? | Flujo de datos, estados relevantes y comportamiento frente a errores. |
| Técnica | ¿Cómo preservaste la coherencia de los datos al cambiar una aplicación con MySQL o MongoDB? | Una comprobación o cambio concreto ligado al modelo de datos real. |
| Técnica | ¿Qué tratamiento recibían los campos de Booking cuyo formato difería del de GIATA? | Un ejemplo permitido, el criterio del mapeo y el modo de validarlo. |
| Técnica | ¿Qué revisas personalmente después de que Claude CLI cambie código? | Qué comprueba cada agente, qué comprueba Lluc y cuándo rechaza un cambio. |
| Profundidad | ¿Por qué se separó la adaptación de Booking y GIATA y qué alternativa había? | Decisión, consecuencias para los contratos y ámbito de responsabilidad. |
| Profundidad | ¿Cómo detectabais y gestionabais un envío fallido o incompleto? | Señales, recuperación y aportación atribuible en un caso real. |
| Profundidad | ¿Qué medida podría demostrar que una integración o funcionalidad mejoró? | Línea base, periodo, fuente y qué parte del cambio puede atribuirse. |
| Validación | ¿Qué pruebas automatizabas en Dingus y qué pasaba por la CI de empresa? | Qué checks y tipos de pruebas existían, quién los configuraba y ejemplos publicables. |
| Validación | ¿Qué decisiones de producto o arquitectura tomabas tú y cuáles se resolvían con el equipo? | Alcance de la decisión y criterio empleado. |
| Validación | ¿En qué situaciones profesionales has usado el inglés? | Ejemplos en conversación, documentación o reuniones y nivel acreditado, si existe. |

## Trazabilidad de las afirmaciones del CV

Las líneas del CV editado se refieren a esta revisión. Los enlaces a fuentes apuntan a la base previa. Los títulos de sección y la puntuación son decisiones de presentación. La fecha del pie identifica esta edición.

| Ubicación en el HTML | Afirmación o contenido | Fuente |
| --- | --- | --- |
| 104–105, cabecera | Lluc Bosch Ramis, Software Engineer. | [CV anterior, líneas 284–285](https://github.com/lluc898/portfolio/blob/bd25fe8/cv/lluc-bosch-ramis.html#L284-L285) · [CODEX.md, líneas 103–109](https://github.com/lluc898/portfolio/blob/bd25fe8/CODEX.md#L103-L109) |
| 106, cabecera | España. | [CV anterior, línea 287](https://github.com/lluc898/portfolio/blob/bd25fe8/cv/lluc-bosch-ramis.html#L287) · [CODEX.md, líneas 111–113](https://github.com/lluc898/portfolio/blob/bd25fe8/CODEX.md#L111-L113) |
| 107, cabecera | Teléfono y correo, con sus destinos `tel:` y `mailto:`. | [CV anterior, líneas 288–289](https://github.com/lluc898/portfolio/blob/bd25fe8/cv/lluc-bosch-ramis.html#L288-L289) |
| 108, cabecera | URL visible de la web, LinkedIn y GitHub, con los mismos destinos. | [CV anterior, línea 290](https://github.com/lluc898/portfolio/blob/bd25fe8/cv/lluc-bosch-ramis.html#L290) y [líneas 380–381](https://github.com/lluc898/portfolio/blob/bd25fe8/cv/lluc-bosch-ramis.html#L380-L381) · [src/data/contact.ts, líneas 4–5](https://github.com/lluc898/portfolio/blob/bd25fe8/src/data/contact.ts#L4-L5) |
| 114, perfil | Software Engineer full-stack en Dingus desde julio de 2022. Python, Django, Flask, React y JavaScript. | [src/i18n/copy.ts, líneas 72–73](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L72-L73) y [línea 371](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L371) |
| 114, perfil | Desarrollo de un motor de reservas, un producto de gestión de canales e integraciones con Booking y GIATA en el sector hotelero. | [src/i18n/copy.ts, línea 30](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L30) y [línea 119](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L119) · [CODEX.md, línea 147](https://github.com/lluc898/portfolio/blob/bd25fe8/CODEX.md#L147) |
| 114, perfil | Desarrollo con Claude CLI y agentes de IA, revisión de código y seguridad, pruebas unitarias y validación humana del resultado. | [CODEX.md, líneas 183–189](https://github.com/lluc898/portfolio/blob/bd25fe8/CODEX.md#L183-L189) |
| 119–120, experiencia | Software Engineer en Dingus (Hitt Group), desde 07/2022 hasta la actualidad. | [CV anterior, líneas 306–309](https://github.com/lluc898/portfolio/blob/bd25fe8/cv/lluc-bosch-ramis.html#L306-L309) |
| 122, experiencia, viñeta 1 | Desarrollo y mantenimiento de un motor de reservas para el sector hotelero. | [CV anterior, línea 311](https://github.com/lluc898/portfolio/blob/bd25fe8/cv/lluc-bosch-ramis.html#L311) · [src/i18n/copy.ts, líneas 58–65](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L58-L65) |
| 123, experiencia, viñeta 2 | Desarrollo y mantenimiento del producto de gestión de canales, hoteles e integraciones. | [CV anterior, línea 312](https://github.com/lluc898/portfolio/blob/bd25fe8/cv/lluc-bosch-ramis.html#L312) · [src/i18n/copy.ts, línea 119](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L119) |
| 124, experiencia, viñeta 3 | Implementación de la sincronización de Booking a GIATA, consulta de la API oficial de Booking, transformación al formato de GIATA y envío a ese proveedor. | [src/i18n/copy.ts, líneas 81–112](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L81-L112) · [README.md, línea 53](https://github.com/lluc898/portfolio/blob/bd25fe8/README.md#L53) |
| 125, experiencia, viñeta 4 | Diagnóstico y nuevas funcionalidades en aplicaciones web existentes, en backend, frontend y persistencia. | [CV anterior, línea 314](https://github.com/lluc898/portfolio/blob/bd25fe8/cv/lluc-bosch-ramis.html#L314) · [src/i18n/copy.ts, líneas 58–65](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L58-L65) |
| 126, experiencia, viñeta 5 | Claude CLI desde terminal y agentes de IA en ciclos de revisión de código, revisión de seguridad y pruebas unitarias. Validación del código generado o modificado con IA. | [CV anterior, línea 315](https://github.com/lluc898/portfolio/blob/bd25fe8/cv/lluc-bosch-ramis.html#L315) · [CODEX.md, líneas 183–189 y 197](https://github.com/lluc898/portfolio/blob/bd25fe8/CODEX.md#L183-L197) · [src/i18n/copy.ts, línea 209](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L209) |
| 132, competencias | Python y Django en reservas, Flask en gestión de canales. | [CV anterior, líneas 311–312](https://github.com/lluc898/portfolio/blob/bd25fe8/cv/lluc-bosch-ramis.html#L311-L312) · [src/i18n/copy.ts, línea 119](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L119) |
| 133, competencias | React en gestión de canales. JavaScript, HTML, Jinja, CSS y Sass en reservas. | [CV anterior, líneas 311–312](https://github.com/lluc898/portfolio/blob/bd25fe8/cv/lluc-bosch-ramis.html#L311-L312) · [src/i18n/copy.ts, línea 119](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L119) |
| 134, competencias | MySQL en reservas y MongoDB en gestión de canales. | [CV anterior, líneas 311–312](https://github.com/lluc898/portfolio/blob/bd25fe8/cv/lluc-bosch-ramis.html#L311-L312) · [src/i18n/copy.ts, línea 119](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L119) |
| 135, competencias | Integración de APIs externas, mapeo, transformación y sincronización de datos. | [CV anterior, líneas 336–337](https://github.com/lluc898/portfolio/blob/bd25fe8/cv/lluc-bosch-ramis.html#L336-L337) · [src/i18n/copy.ts, líneas 81–104](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L81-L104) |
| 136, competencias | Apache en reservas, Git y Jira. | [CV anterior, líneas 311 y 315](https://github.com/lluc898/portfolio/blob/bd25fe8/cv/lluc-bosch-ramis.html#L311-L315) · [CODEX.md, líneas 180–182](https://github.com/lluc898/portfolio/blob/bd25fe8/CODEX.md#L180-L182) |
| 141, proyecto | ViajerosHub es un proyecto personal de viajes en grupo. El nombre enlaza con el repositorio público `nomads`. | [README.md, líneas 45–51](https://github.com/lluc898/portfolio/blob/bd25fe8/README.md#L45-L51) · [src/i18n/copy.ts, líneas 129–135](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L129-L135) · [src/data/evidence.ts, línea 2](https://github.com/lluc898/portfolio/blob/bd25fe8/src/data/evidence.ts#L2) |
| 142, proyecto | Monorepo con Next.js para web y API y aplicación móvil con Expo/React Native. | [src/i18n/copy.ts, líneas 158–160](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L158-L160) |
| 143, proyecto | Lluc define tareas y criterios de aceptación en GitHub y configura los controles de revisión, QA y CI obligatoria. Los agentes implementan el código. | [src/i18n/copy.ts, líneas 198–201](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L198-L201), [líneas 222–226](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L222-L226), [CI obligatoria, líneas 260–272](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L260-L272) y [ejemplo de criterio, líneas 287–295](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L287-L295) |
| 144, proyecto | Recuento de ViajerosHub del 11/12/2026, con 59 PR integradas y 32 incidencias de auditoría cerradas con su PR. | [src/data/evidence.ts, líneas 8–12](https://github.com/lluc898/portfolio/blob/bd25fe8/src/data/evidence.ts#L8-L12) · [src/i18n/copy.ts, líneas 186–196](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L186-L196) · [Renderizado del recuento en el portfolio, src/components/NomadsCase.astro, líneas 95–105](https://github.com/lluc898/portfolio/blob/bd25fe8/src/components/NomadsCase.astro#L95-L105) |
| 150–151, formación | Certificados de profesionalidad de nivel 3, Kaicen, 2022–2023. | [CV anterior, líneas 354–357](https://github.com/lluc898/portfolio/blob/bd25fe8/cv/lluc-bosch-ramis.html#L354-L357) · [CODEX.md, líneas 246–253](https://github.com/lluc898/portfolio/blob/bd25fe8/CODEX.md#L246-L253) |
| 152, formación | Programación de sistemas informáticos (IFCT0609). | [Código en CODEX.md, línea 248](https://github.com/lluc898/portfolio/blob/bd25fe8/CODEX.md#L248) · [Denominación oficial en el BOE, RD 686/2011, anexo VI](https://www.boe.es/buscar/doc.php?id=BOE-A-2011-10055) |
| 153, formación | Desarrollo de aplicaciones con tecnologías web (IFCD0210). | [Código en CODEX.md, línea 249](https://github.com/lluc898/portfolio/blob/bd25fe8/CODEX.md#L249) · [Denominación oficial en el BOE, RD 1531/2011, anexo VIII](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2011-19503) |
| 156–157, formación | Técnico Superior en Desarrollo de Aplicaciones Web, EDIB, 2019–2021. | [CV anterior, líneas 349–352](https://github.com/lluc898/portfolio/blob/bd25fe8/cv/lluc-bosch-ramis.html#L349-L352) · [CODEX.md, líneas 240–244](https://github.com/lluc898/portfolio/blob/bd25fe8/CODEX.md#L240-L244) |
| 160–161, formación | Técnico en Sistemas Microinformáticos y Redes, Santa Mónica, 2017–2019. | [CV anterior, líneas 359–362](https://github.com/lluc898/portfolio/blob/bd25fe8/cv/lluc-bosch-ramis.html#L359-L362) · [CODEX.md, líneas 255–259](https://github.com/lluc898/portfolio/blob/bd25fe8/CODEX.md#L255-L259) |
| 167, idiomas | Castellano y catalán nativos, inglés intermedio. | [CV anterior, líneas 371–373](https://github.com/lluc898/portfolio/blob/bd25fe8/cv/lluc-bosch-ramis.html#L371-L373) · [CODEX.md, líneas 133–137](https://github.com/lluc898/portfolio/blob/bd25fe8/CODEX.md#L133-L137) |
| 171, pie | Actualización del CV en diciembre de 2026. | Fecha de esta edición solicitada para la incidencia #24. |

## Adaptación a ofertas

Edita [el HTML del CV](../../cv/lluc-bosch-ramis.html) y mueve bloques completos de `<section>` en el DOM para que el orden visible y el extraído coincidan. Las referencias siguientes identifican el `id` del encabezado y la línea original. Conserva el cargo de cabecera y el de Dingus. Ajusta la primera frase del perfil, las primeras viñetas y el orden de competencias según los requisitos reales de cada oferta.

| Oferta | Orden tras el perfil | Ediciones concretas | Palabras clave respaldadas |
| --- | --- | --- | --- |
| Backend Python/Django | Experiencia, Competencias, Formación, Idiomas, con Proyectos antes de Formación si aporta evidencia relevante para la oferta. | En `profile-heading` (114), abre con «Desarrollo backend con Python y Django en un motor de reservas para el sector hotelero». En `experience-heading`, sube el diagnóstico de aplicaciones (125) y la integración (124) tras la viñeta del motor (122). En `skills-heading`, coloca Backend (132), Bases de datos (134) e Integraciones (135) al principio. | Python, Django, Flask, MySQL, MongoDB, APIs externas, persistencia de datos. |
| Full-Stack Python + React | Experiencia, Competencias, Proyectos, Formación, Idiomas. | En `profile-heading` (114), abre con «Desarrollo web full-stack con Python, Django, Flask, React y JavaScript para el sector hotelero». Conserva juntas las viñetas de reservas y canales (122–123). En `skills-heading`, deja Backend (132) y Frontend (133) al principio y conserva el vínculo de cada tecnología con su producto. | Full-stack, Python, Django, Flask, React, JavaScript, HTML, Jinja, CSS, Sass. |
| Integraciones travel/hotel | Experiencia, Competencias, Proyectos, Formación, Idiomas. | En `profile-heading` (114), abre con «Desarrollo integraciones de APIs externas para productos del sector hotelero». Sube Booking–GIATA (124) al primer puesto de `experience-heading` y deja después reservas y canales (122–123). Sube Integraciones (135) en `skills-heading`. Conserva ViajerosHub (141–144) como proyecto personal de viajes. | Booking, GIATA, APIs externas, sincronización de datos, mapeo de datos, transformación de datos, motor de reservas, gestión de canales. |
| Desarrollo asistido por IA | Experiencia, Proyectos, Competencias, Formación, Idiomas. | En `profile-heading` (114), abre con «Desarrollo software con Claude CLI y agentes de IA en ciclos de revisión de código y pruebas unitarias». En `experience-heading`, sube la viñeta sobre IA (126) y mantén una viñeta de producto justo después. Mueve `projects-heading` (139–145) tras Experiencia para presentar la evidencia pública de CI, revisión y QA de ViajerosHub. | Claude CLI, agentes de IA, revisión de código, revisión de seguridad, pruebas unitarias, validación humana, integración continua (CI), QA. |

Cuando la oferta use términos distintos, incorpora su redacción si describe la misma experiencia y puedes señalar la fuente. Para situar un requisito de CI o de pruebas en la experiencia laboral, verifica primero su alcance con Lluc. Tras cada variante, genera el PDF de nuevo y comprueba la extracción de los bloques reordenados.

## Datos para completar en futuras versiones del CV

| Dato | Dónde incorporarlo |
| --- | --- |
| Volumen y frecuencia de sincronización, sistemas conectados, fiabilidad o resultados por producto. Cada cifra puede incluir unidad, periodo, fuente, línea base cuando corresponda y alcance de la aportación. | En la viñeta de Experiencia del producto o integración correspondiente, con las cifras autorizadas para publicar. |
| Ciudad o zona horaria que Lluc quiera publicar, modalidad de trabajo, disponibilidad de incorporación y movilidad. | En la cabecera, junto a la ubicación. |
| Nivel de inglés según el MCER, acreditación y ejemplos de uso profesional oral o escrito. | En Idiomas. |
| Tipos de pruebas que escribe o ejecuta, herramientas, controles de CI/CD y responsabilidad sobre ellos en Dingus. | En una viñeta de Experiencia y, cuando proceda, en Competencias técnicas. |
| Componentes a cargo, alcance y evolución de las responsabilidades, decisiones propias o compartidas y gestión de incidencias o despliegues. | En las viñetas de Experiencia sobre cada producto o integración. |

## Regeneración y validación del PDF

Usa Node 24. Ejecuta los comandos desde la raíz del repositorio. Para preparar el entorno, usa `npm ci` y `npx playwright install chromium` según sea necesario. Esta edición usó Playwright 1.62.1 y su Chromium.

Comando exacto usado para generar el PDF.

```bash
node --input-type=module <<'JS'
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(pathToFileURL(resolve("cv/lluc-bosch-ramis.html")).href);
  await page.pdf({
    path: "public/cv-lluc-bosch-ramis.pdf",
    format: "A4",
    preferCSSPageSize: true,
    displayHeaderFooter: false,
    tagged: true,
  });
} finally {
  await browser.close();
}
JS
```

Con Poppler disponible, comprueba los metadatos de página, las anotaciones de enlace y el texto seleccionable. La última línea genera la captura directamente del PDF.

```bash
pdfinfo public/cv-lluc-bosch-ramis.pdf
pdfinfo -url public/cv-lluc-bosch-ramis.pdf
pdffonts public/cv-lluc-bosch-ramis.pdf
pdftotext -layout public/cv-lluc-bosch-ramis.pdf -
pdftoppm -f 1 -l 1 -r 144 -png -singlefile public/cv-lluc-bosch-ramis.pdf docs/cv/2026-12-cv-pagina-1
```

**Resultado.** Una página A4 (594,96 × 841,92 pt) con cuerpo de 11 pt y pie de 10 pt. HTML en Arial/Helvetica y equivalencia Liberation Sans incrustada con Unicode en este entorno. El PDF está etiquetado y su texto puede seleccionarse y extraerse. Se revisó el orden de la cabecera, el perfil, la experiencia, las competencias, el proyecto, la formación, los idiomas y el pie, tanto con `-layout` como con `-raw`. `pdfinfo -url` muestra los cinco enlaces originales con los mismos destinos y el repositorio de ViajerosHub como sexto enlace. El PNG a 144 ppp permite comprobar sangrías, tamaños, contraste, márgenes y ausencia de recortes.

**Portfolio ES y EN.** Ambas rutas usan los mismos componentes. El hero, las dos navegaciones, el contacto y el pie enlazan al archivo que conserva su nombre. Las etiquetas de descarga están localizadas y ambas versiones indican 07/2022 como inicio en Dingus. Las páginas carecen de una fecha de edición del CV que haya que sincronizar. [Destino compartido](../../src/data/contact.ts) · [Hero](../../src/components/PortfolioPage.astro) · [Navegación](../../src/components/Header.astro) · [Contacto](../../src/components/ContactSection.astro) · [Pie](../../src/components/SiteFooter.astro) · [Textos ES y EN](../../src/i18n/copy.ts)

![Página A4 del CV, renderizada a partir del PDF final](2026-12-cv-pagina-1.png)
