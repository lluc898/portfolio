# Diseño del portfolio de Lluc Bosch Ramis

El portfolio presenta a Lluc como Software Engineer, muestra cómo configura equipos de agentes y aporta evidencia pública mediante tareas reales y el caso de estudio de ViajerosHub (repositorio `nomads`). Los nodos, conectores y secuencias comparten el mismo lenguaje visual. Las decisiones y los criterios por sección se detallan en el [handoff del rediseño](design-plans/2026-12-rediseno-portfolio.md).

## Sistema visual

Los tokens viven en `src/styles/tokens.css`. El selector de tema añade `.dark` al documento y guarda la preferencia. Antes de que se cargue la interfaz, el layout lee la preferencia guardada o la del sistema.

| Token | Claro | Oscuro | Uso |
| --- | --- | --- | --- |
| `--bg` | `#f6f4ef` | `#0f0f0d` | Fondo |
| `--ink` | `#15140f` | `#f3f1ea` | Texto |
| `--muted` | `#575349` | `#a9a498` | Texto secundario |
| `--surface` | `#ffffff` | `#181815` | Tarjetas |
| `--surface-2` | `#ece8e0` | `#211f1b` | Diagramas y fondos secundarios |
| `--signal` | `#ff5b2e` | `#ff6b3d` | CTA prioritario y nodos activos |
| `--on-signal` | `#15140f` | `#0f0f0d` | Texto encima de la señal |
| `--focus` | `#b23a10` | `#ff8b66` | Anillo de foco |

Inter Variable es la fuente principal y usa peso 800 y tracking `-0.045em` en los titulares. Los h4 usan peso 650, tracking `-0.01em` e interlineado 1.3. JetBrains Mono Variable distingue identificadores, horas, chips y etiquetas de los diagramas. Ambas familias se sirven localmente.

La retícula de puntos del hero se dibuja en un pseudoelemento detrás del contenido. La cabecera utiliza el mismo fondo en todo el ancho. Las tarjetas usan un borde fino y radios del sistema. La leyenda del flujo de agentes identifica cada tipo con una forma neutra y su etiqueta (círculo para Claude, cuadrado para Codex y rombo para la puerta de calidad). Los nodos repiten esas formas y su color indica el estado.

## Página y responsive

El recorrido es **Hero → IA → Experiencia → ViajerosHub → Contacto**. Las rutas `/` y `/en` comparten componentes, estructura y anclas. El selector mantiene el orden ES | EN y conserva el ancla activa al cambiar de idioma.

- **Hero.** Presenta Dingus y el stack profesional antes de la propuesta de IA. El nombre, el retrato, el lead y la descarga del CV deben quedar dentro del primer viewport de referencia.
- **IA.** Expone qué configura Lluc, qué ejecuta el equipo y cómo se pueden comprobar las ejecuciones en GitHub. El flujo y las fichas pasan a una columna en móvil.
- **Experiencia.** Agrupa perfil, Dingus, el caso profesional Booking → GIATA y el stack. Las anclas `#perfil`, `#caso-integraciones` y `#stack` siguen disponibles.
- **ViajerosHub.** El caso de estudio combina capturas públicas, capas de arquitectura, CI, auditorías y el aviso del entorno de pruebas.
- **Contacto.** El panel invertido agrupa email, CV y perfiles públicos. La 404 presenta ambos idiomas y una salida a cada home.

La retícula de referencia pasa de cuatro columnas en móvil a ocho desde 48 rem y doce desde 64 rem. La validación utiliza 390×844 y 1440×900 como viewports de referencia y comprueba el reflow a 320 px. En móvil se compactan el padding y los huecos sin ocultar contenido.

## Movimiento y acceso

`src/styles/motion.css` centraliza las duraciones y el easing. Un observador aplica una entrada breve a las cabeceras de sección y a la captura de ViajerosHub cuando aparecen por primera vez. Las entradas usan opacidad y desplazamiento y dejan el contenido legible desde el principio. El hero se muestra desde el primer frame y su retícula permanece fija.

El flujo de agentes, las cronologías de evidencia, la integración Booking → GIATA y las capas de ViajerosHub comparten `scroll-flow.ts`. Un listener pasivo agrupa las lecturas en un frame. El avance utiliza 3,6 veces el recorrido de la lista entre la primera y la última etapa. Cuando falta recorrido para completar la lista a la vista, el contenedor reserva la diferencia y la lista se desplaza más despacio dentro de él. El primer nodo se activa al entrar y el último paso termina antes de quedar bajo la cabecera. En dispositivos táctiles se mantiene la altura de referencia si el ancho sigue igual y la diferencia de altura es de hasta 120 px, para que al aparecer o desaparecer la barra del navegador no salten los pasos. Los estados retroceden al subir y todo el recorrido sigue el scroll natural de la página.

Los conectores se rellenan con `scaleX` o `scaleY` según el avance. Los cinco recorridos distinguen los estados con un nodo hueco mientras el paso está pendiente, un anillo alrededor del nodo en curso y un nodo relleno con una marca de verificación al completarse. El flujo de agentes y las capas de ViajerosHub también muestran los nombres de los estados junto al nodo. La pista pendiente de ViajerosHub contrasta 4,18:1 en tema claro y 4,44:1 en oscuro. El lector de pantalla recibe el paso actual mediante `aria-current="step"` y puede leer toda la lista. Las ramas de revisión y QA conservan sus salidas condicionales.

Sin JavaScript y con movimiento reducido, se muestran el contenido, los conectores rellenos y las marcas de verificación de todos los pasos. El tema y el idioma usan un fundido breve cuando el navegador admite View Transitions. Los botones responden al hover y a la pulsación, las tarjetas con enlaces resaltan el borde y el foco es visible. La copia del email anuncia su resultado en una región `aria-live`.

## Validación

El h1, el lead y el retrato se renderizan desde el primer frame. El CSS se incorpora al HTML para aplicar los estilos sin esperar una petición adicional. El retrato tiene variantes responsivas con prioridad alta y las capturas del caso se cargan de forma diferida con dimensiones declaradas.

El presupuesto del punto de control es una mediana de LCP de hasta 2214 ms en ES y 2208 ms en EN, rendimiento Lighthouse ≥ 95 y CLS objetivo ≤ 0.02. Las medianas de cada bloque y las comprobaciones de accesibilidad y enlaces se registran en el [§14 del handoff](design-plans/2026-12-rediseno-portfolio.md#14-evidencia-de-cierre-la-rellena-el-developer-o-qa).

La altura del documento se mide en Chromium a 390 px con las fuentes cargadas y tras recorrer la página completa. Issue #15 la redujo de 16 893 a 15 395 px en ES y de 16 451 a 15 003 px en EN, sin retirar contenido salvo los chips de stack duplicados del puesto.

En la issue #25, Chromium a 390 × 844 pasó de 15 364 a 15 136 px en ES (−228 px) y de 14 997 a 14 751 px en EN (−246 px), frente al commit base `aa89e8a`. El panel del flujo pasó de 899 a 848 px en ES y de 914 a 868 px en EN.
