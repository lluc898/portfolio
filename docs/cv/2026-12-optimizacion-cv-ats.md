# Optimización del CV para ATS y selección técnica · diciembre de 2026

Trabajo realizado para [Mejorar CV, incidencia #24](https://github.com/lluc898/portfolio/issues/24). Evaluación con la skill Recruiter en modo **solo CV**. Las conclusiones sobre Lluc se basan en el CV y el portfolio de la revisión `bd25fe8`. La documentación externa se usa para comprobar denominaciones oficiales y el funcionamiento de sistemas ATS concretos.

## Evaluación de Recruiter

**Perfil y nivel estimado.** Software Engineer de producto web con experiencia profesional en Dingus desde julio de 2022. El material describe trabajo sobre dos productos hoteleros, desde interfaces y servicios hasta persistencia, y la implementación del flujo de sincronización Booking–GIATA. La estimación **mid, con confianza media**, se apoya en ese alcance. En entrevista conviene contrastar la autonomía ante problemas ambiguos, el impacto atribuible, la responsabilidad operativa y la influencia técnica en el equipo antes de calibrar un nivel senior. Esta estimación se reserva para el análisis. [Experiencia y alcance declarados](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L55-L119)

**Fortalezas demostradas.** La evidencia del CV sitúa Python, Django, Flask, React y JavaScript en productos concretos. El caso Booking–GIATA muestra una contribución precisa entre contratos distintos y permite preguntar por una decisión de diseño. El flujo profesional con Claude CLI incorpora revisión de código, revisión de seguridad, pruebas unitarias y validación humana. ViajerosHub aporta evidencia pública de configuración de agentes y controles de CI, revisión y QA en un proyecto personal. [Productos y caso de integración](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L81-L119) · [Práctica de desarrollo con IA](https://github.com/lluc898/portfolio/blob/bd25fe8/CODEX.md#L181-L212) · [ViajerosHub](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L185-L201)

**Profundidad y progresión.** La evidencia respalda **ha utilizado** para el stack profesional y una implementación de integración de principio a fin. La separación de la transformación de datos es una decisión técnica descrita. Falta conocer las alternativas evaluadas, los fallos gestionados y la autonomía en otras decisiones para valorar **domina** o **lidera** en un ámbito más amplio. La trayectoria documentada permite establecer continuidad en el puesto y muestra variedad de contribuciones. La evolución de responsabilidades y la eventual coordinación de personas quedan por confirmar. [Trayectoria profesional](https://github.com/lluc898/portfolio/blob/bd25fe8/CODEX.md#L161-L189) · [Responsabilidad y decisión en la integración](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L101-L113)

**Encaje probable.** Priorizaría una primera conversación para puestos de integraciones hoteleras, full-stack Python y React o backend Python/Django con trabajo sobre producto y APIs. El desarrollo asistido por IA funciona como experiencia adicional en equipos que evalúan cómo se verifica el código. En backend centrado en operación a escala o en puestos de liderazgo técnico conviene verificar las responsabilidades esperadas antes de valorar el encaje. Para ofertas de IA centradas en entrenar o desplegar modelos, haría falta evidencia específica de ese trabajo. Los requisitos de una vacante concreta determinarán qué experiencia es esencial y qué habilidades son transferibles.

| Observación | Riesgo en selección | Mejora aplicada o dato a validar |
| --- | --- | --- |
| El PDF anterior colocaba dos viñetas distintas en una misma fila y repartía competencias y formación en columnas. La extracción con `pdftotext -layout` lo reprodujo. | El lector puede asignar tecnologías, fechas o centros al bloque equivocado. | Columna única en el HTML y en el PDF, viñetas secuenciales y un bloque por formación. |
| Las etiquetas `Data mapping`, `Transformers` y `Pull/Push` dependían del contexto. | Una búsqueda por integración de APIs, transformación o sincronización podía perder evidencia relevante. `Transformers` también puede entenderse como una referencia a modelos de IA. | Mapeo, transformación y sincronización de datos. Una viñeta describe la consulta de la API de Booking, la adaptación al formato de GIATA y el envío. |
| Las viñetas anteriores acumulaban nombres de herramientas y la integración aparecía de forma genérica. | Cuesta ver qué trabajo realizó Lluc y qué tecnología corresponde a cada producto. | La experiencia abre cada viñeta con la acción. Competencias vincula backend, frontend y bases de datos a los productos en los que se usaron. |
| La descripción cubre actividades y un resultado funcional, con alcance cuantitativo pendiente. | Un equipo puede necesitar evidencia de volumen, fiabilidad o mejoras atribuibles para avanzar. | El resultado observable es el flujo entre Booking y GIATA. Quedan por validar la escala, el contexto operativo y las métricas publicables. |
| La revisión y las pruebas con IA aparecen en la experiencia. También existe evidencia pública de CI en el proyecto personal. | Puede confundirse la práctica de un flujo asistido con la responsabilidad sobre toda la CI, QA o estrategia de pruebas de Dingus. | La CI se menciona bajo ViajerosHub. En experiencia se concreta el flujo de revisión, seguridad, pruebas unitarias y validación de código que describen las fuentes. |
| Los certificados estaban abreviados y el inglés figura como intermedio. | Una búsqueda por el nombre oficial del certificado puede perder la coincidencia. Una oferta en inglés puede exigir una prueba o un nivel concreto. | Nombre oficial y código de cada certificado. Confirmar nivel de inglés y disponibilidad real cuando la vacante los requiera. |

**Filtrado ATS.** La extracción del CV, la búsqueda por términos y las reglas de descarte del formulario son mecanismos distintos. Greenhouse documenta que las columnas, tablas y elementos gráficos pueden causar importaciones parciales. Lever admite PDF y propone comprobar si se puede seleccionar el texto. Una regla configurada para una vacante puede descartar según una respuesta del formulario. Si la oferta exige una tecnología, una duración mínima, una titulación, un idioma o disponibilidad geográfica, compara el requisito con la evidencia y comprueba los campos importados antes de enviar. La prueba de extracción aquí es local. [Formatos de Greenhouse](https://support.greenhouse.io/hc/en-us/articles/200989175-Unsuccessful-resume-parse) · [Extracción en Lever](https://help.lever.co/s/article/Understanding-Resume-Parsing) · [Reglas por vacante en Greenhouse](https://support.greenhouse.io/hc/en-us/articles/203105595-Application-rules-overview)

Tras revisar el CV anterior y las fuentes, las reservas se centran en evidencia por completar. La incidencia pública pide optimizar la terminología y carece de un glosario explícito. Los términos de integración adoptados se apoyan en el caso Booking–GIATA y en las competencias originales.

### Preguntas para completar el perfil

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
| 108, cabecera | Web, LinkedIn y GitHub, con sus mismos destinos. | [CV anterior, línea 290](https://github.com/lluc898/portfolio/blob/bd25fe8/cv/lluc-bosch-ramis.html#L290) y [líneas 380–381](https://github.com/lluc898/portfolio/blob/bd25fe8/cv/lluc-bosch-ramis.html#L380-L381) · [src/data/contact.ts, líneas 4–5](https://github.com/lluc898/portfolio/blob/bd25fe8/src/data/contact.ts#L4-L5) |
| 114, perfil | Desarrollo web full-stack en tecnología hotelera en Dingus desde julio de 2022, con backend, frontend e integración de APIs externas. | [src/i18n/copy.ts, líneas 55–74](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L55-L74), [83–85](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L83-L85) y [371](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L371) |
| 114, perfil | Revisión y pruebas del código desarrollado con IA. | [CODEX.md, líneas 183–189](https://github.com/lluc898/portfolio/blob/bd25fe8/CODEX.md#L183-L189) · [src/i18n/copy.ts, líneas 76–77](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L76-L77) |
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
| 141–142, proyecto | ViajerosHub es un proyecto personal web y móvil para viajes en grupo. El nombre enlaza con el repositorio público `nomads`. | [README.md, líneas 45–51](https://github.com/lluc898/portfolio/blob/bd25fe8/README.md#L45-L51) · [src/i18n/copy.ts, líneas 129–135](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L129-L135) · [src/data/evidence.ts, línea 2](https://github.com/lluc898/portfolio/blob/bd25fe8/src/data/evidence.ts#L2) y [línea 26](https://github.com/lluc898/portfolio/blob/bd25fe8/src/data/evidence.ts#L26) |
| 142, proyecto | Define tareas y criterios en GitHub. Configura el equipo de agentes y sus controles de CI, revisión y QA. | [src/i18n/copy.ts, líneas 185–201](https://github.com/lluc898/portfolio/blob/bd25fe8/src/i18n/copy.ts#L185-L201) · [Evidencia de CI, src/data/evidence.ts, líneas 26–33](https://github.com/lluc898/portfolio/blob/bd25fe8/src/data/evidence.ts#L26-L33) |
| 148–149, formación | Certificados de profesionalidad de nivel 3, Kaicen, 2022–2023. | [CV anterior, líneas 354–357](https://github.com/lluc898/portfolio/blob/bd25fe8/cv/lluc-bosch-ramis.html#L354-L357) · [CODEX.md, líneas 246–253](https://github.com/lluc898/portfolio/blob/bd25fe8/CODEX.md#L246-L253) |
| 150, formación | Programación de sistemas informáticos (IFCT0609). | [Código en CODEX.md, línea 248](https://github.com/lluc898/portfolio/blob/bd25fe8/CODEX.md#L248) · [Denominación oficial en el BOE, RD 686/2011, anexo VI](https://www.boe.es/buscar/doc.php?id=BOE-A-2011-10055) |
| 151, formación | Desarrollo de aplicaciones con tecnologías web (IFCD0210). | [Código en CODEX.md, línea 249](https://github.com/lluc898/portfolio/blob/bd25fe8/CODEX.md#L249) · [Denominación oficial en el BOE, RD 1531/2011, anexo VIII](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2011-19503) |
| 154–155, formación | Técnico Superior en Desarrollo de Aplicaciones Web, EDIB, 2019–2021. | [CV anterior, líneas 349–352](https://github.com/lluc898/portfolio/blob/bd25fe8/cv/lluc-bosch-ramis.html#L349-L352) · [CODEX.md, líneas 240–244](https://github.com/lluc898/portfolio/blob/bd25fe8/CODEX.md#L240-L244) |
| 158–159, formación | Técnico en Sistemas Microinformáticos y Redes, Santa Mónica, 2017–2019. | [CV anterior, líneas 359–362](https://github.com/lluc898/portfolio/blob/bd25fe8/cv/lluc-bosch-ramis.html#L359-L362) · [CODEX.md, líneas 255–259](https://github.com/lluc898/portfolio/blob/bd25fe8/CODEX.md#L255-L259) |
| 165, idiomas | Castellano y catalán nativos, inglés intermedio. | [CV anterior, líneas 371–373](https://github.com/lluc898/portfolio/blob/bd25fe8/cv/lluc-bosch-ramis.html#L371-L373) · [CODEX.md, líneas 133–137](https://github.com/lluc898/portfolio/blob/bd25fe8/CODEX.md#L133-L137) |
| 169, pie | Actualización del CV en diciembre de 2026. | Fecha de esta edición solicitada para la incidencia #24. |

## Adaptación a ofertas

Edita [el HTML del CV](../../cv/lluc-bosch-ramis.html) y mueve bloques completos de `<section>` en el DOM para que el orden visible y el extraído coincidan. Las referencias siguientes identifican el `id` del encabezado y la línea original. Conserva el cargo de cabecera y el de Dingus. Ajusta la primera frase del perfil, las primeras viñetas y el orden de competencias según los requisitos reales de cada oferta.

| Oferta | Orden tras el perfil | Ediciones concretas | Palabras clave respaldadas |
| --- | --- | --- | --- |
| Backend Python/Django | Experiencia, Competencias, Formación, Idiomas, con Proyectos antes de Formación si aporta evidencia relevante para la oferta. | En `profile-heading` (114), abre con «Desarrollo backend con Python y Django en un motor de reservas para el sector hotelero». En `experience-heading`, sube el diagnóstico de aplicaciones (125) y la integración (124) tras la viñeta del motor (122). En `skills-heading`, coloca Backend (132), Bases de datos (134) e Integraciones (135) al principio. | Python, Django, Flask, MySQL, MongoDB, APIs externas, persistencia de datos. |
| Full-Stack Python + React | Experiencia, Competencias, Proyectos, Formación, Idiomas. | En `profile-heading` (114), abre con «Desarrollo web full-stack con Python, Django, Flask, React y JavaScript para el sector hotelero». Conserva juntas las viñetas de reservas y canales (122–123). En `skills-heading`, deja Backend (132) y Frontend (133) al principio y conserva el vínculo de cada tecnología con su producto. | Full-stack, Python, Django, Flask, React, JavaScript, HTML, Jinja, CSS, Sass. |
| Integraciones travel/hotel | Experiencia, Competencias, Proyectos, Formación, Idiomas. | En `profile-heading` (114), abre con «Desarrollo integraciones de APIs externas para productos del sector hotelero». Sube Booking–GIATA (124) al primer puesto de `experience-heading` y deja después reservas y canales (122–123). Sube Integraciones (135) en `skills-heading`. Conserva ViajerosHub (141–142) como proyecto personal de viajes. | Booking, GIATA, APIs externas, sincronización de datos, mapeo de datos, transformación de datos, motor de reservas, gestión de canales. |
| Desarrollo asistido por IA | Experiencia, Proyectos, Competencias, Formación, Idiomas. | En `profile-heading` (114), abre con «Desarrollo software con Claude CLI y agentes de IA en ciclos de revisión de código y pruebas unitarias». En `experience-heading`, sube la viñeta sobre IA (126) y mantén una viñeta de producto justo después. Mueve `projects-heading` (139–143) tras Experiencia para presentar la evidencia pública de CI, revisión y QA de ViajerosHub. | Claude CLI, agentes de IA, revisión de código, revisión de seguridad, pruebas unitarias, validación humana, integración continua (CI), QA. |

Cuando la oferta use términos distintos, incorpora su redacción si describe la misma experiencia y puedes señalar la fuente. Para situar un requisito de CI o de pruebas en la experiencia laboral, verifica primero su alcance con Lluc. Tras cada variante, genera el PDF de nuevo y comprueba la extracción de los bloques reordenados.

## Datos pendientes de Lluc

- **Métricas.** Volumen de datos sincronizados, periodicidad, destinos o sistemas cubiertos, incidencias, fiabilidad y resultados medibles por producto. Para cada cifra, confirmar unidad, periodo, fuente, línea base si procede, atribución personal y permiso de publicación.
- **Ubicación y disponibilidad.** Ciudad o zona horaria que quiera publicar, modalidad preferida, disponibilidad para incorporarse, desplazarse o trasladarse.
- **Inglés.** Uso profesional oral y escrito, nivel MCER confirmado y certificación si existe. La fuente actual recoge «intermedio».
- **Pruebas y CI en Dingus.** Tipos de pruebas que escribió o ejecutó personalmente, herramientas empleadas, controles de CI/CD aplicados y responsabilidades concretas. Confirmar qué ejemplos se pueden divulgar.
- **Responsabilidad y decisiones en Dingus.** Componentes que mantuvo, decisiones propias y compartidas, alternativas, responsabilidad sobre incidencias o despliegues y cambios de alcance en el puesto. Aclarar quién definió el mapeo y la gestión de errores en la integración y qué efectos se observaron.

## Regeneración y validación del PDF

Usa Node 24. Si el entorno aún carece de las dependencias del repositorio o del navegador de Playwright, ejecuta `npm ci` y `npx playwright install chromium` con Node 24. Esta edición usó Playwright 1.62.1 y el Chromium de su caché. Los comandos se ejecutan desde la raíz del repositorio.

Comando exacto usado para generar el PDF.

```bash
export PATH=/home/lluc/.local/opt/node24/bin:$PATH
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
