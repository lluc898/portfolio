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

La dirección visual es **señal en directo**: el nodo naranja de la marca recorre la página. Entra en el hero, ilumina la retícula alrededor del puntero, rellena el conector de la banda de pruebas, abre cada sección con una regla de capítulo y termina en el panel de contacto. El hero usa capas decorativas detrás del contenido (`.hero-field`): una retícula neutra, una copia en color señal enmascarada alrededor del puntero (`--grid-lit`) y, desde 64 rem, conectores SVG que llegan al retrato. En escritorio el apellido se desplaza a la derecha para dar una composición editorial asimétrica. Los estilos del hero viven en `src/styles/hero.css`. La cabecera utiliza el mismo fondo en todo el ancho. Las tarjetas usan un borde fino y radios del sistema. La leyenda del flujo de agentes identifica cada tipo con una forma neutra y su etiqueta (círculo para Claude, cuadrado para Codex y rombo para la puerta de calidad). Los nodos repiten esas formas y su color indica el estado.

## Página y responsive

El recorrido es **Hero → IA → Experiencia → ViajerosHub → Contacto**. Las rutas `/` y `/en` comparten componentes, estructura y anclas. El selector mantiene el orden ES | EN y conserva el ancla activa al cambiar de idioma.

- **Hero.** Presenta Dingus y el stack profesional antes de la propuesta de IA. El nombre, el retrato, el lead y la descarga del CV deben quedar dentro del primer viewport de referencia.
- **IA.** Expone qué configura Lluc, qué ejecuta el equipo y cómo se pueden comprobar las ejecuciones en GitHub. El flujo y las fichas pasan a una columna en móvil.
- **Experiencia.** Agrupa perfil, Dingus, el caso profesional Booking → GIATA y el stack. Las anclas `#perfil`, `#caso-integraciones` y `#stack` siguen disponibles.
- **ViajerosHub.** El caso de estudio combina capturas públicas, capas de arquitectura, CI, auditorías y el aviso del entorno de pruebas.
- **Contacto.** El panel invertido agrupa email, CV y perfiles públicos. La 404 presenta ambos idiomas y una salida a cada home.

La retícula de referencia pasa de cuatro columnas en móvil a ocho desde 48 rem y doce desde 64 rem. La validación utiliza 390×844 y 1440×900 como viewports de referencia y comprueba el reflow a 320 px. En móvil se compactan el padding y los huecos sin ocultar contenido.

## Movimiento y acceso

`src/styles/motion.css` centraliza las duraciones (`--dur-1` a `--dur-4`) y los easings (`--ease-out`, `--ease-out-expo` y `--ease-spring`). Todo el movimiento está dentro de `prefers-reduced-motion: no-preference`, y ninguna animación se repite de forma indefinida.

- **Entrada del hero.** Las palabras del nombre suben en secuencia solo con `transform`, sin bajar la opacidad, para que el h1, el lead y el retrato se pinten en el primer frame. Después cae el punto final, se abre la retícula, se dibujan los conectores (`stroke-dashoffset`) y los cuatro nodos de la banda de pruebas se encienden de izquierda a derecha.
- **Profundidad al salir.** Con `animation-timeline: scroll(root)` la retícula baja más despacio que el contenido y el retrato sube algo más rápido durante el primer viewport. Los navegadores sin scroll-driven animations muestran la composición estática.
- **Cabeceras de sección.** Un observador marca la cabecera al entrar por primera vez. Primero se dibuja la regla de capítulo y luego entran la etiqueta, el título y la introducción. El contenido conserva al menos un 80 % de opacidad durante la entrada.
- **Revelados ligados al scroll.** La escena de ViajerosHub y el panel de contacto se abren con `clip-path` ligado a `view()`, y el móvil de ViajerosHub se mueve a otra velocidad que el navegador. Siguen la posición del scroll en ambos sentidos y no capturan la rueda.
- **Puntero.** `pointer-fx.ts` usa un único listener pasivo de `pointermove` agrupado por frame y solo se activa con puntero fino y sin movimiento reducido. Ilumina la retícula del hero y del contacto, inclina el retrato hasta 6°, añade un foco de luz a las tarjetas y atrae los CTA marcados con `data-magnetic` hasta 8 px mediante la propiedad `translate`. Al cambiar cualquiera de las dos preferencias se retiran los listeners y se limpian los estilos. El foco del teclado no desplaza los CTA.
- **Menú móvil.** Los enlaces entran escalonados al abrirse.

El flujo de agentes, las cronologías de evidencia, la integración Booking → GIATA y las capas de ViajerosHub comparten `scroll-flow.ts`. Un listener pasivo agrupa las lecturas en un frame. El avance utiliza 3,6 veces el recorrido de la lista entre la primera y la última etapa. Cuando falta recorrido para completar la lista a la vista, se reserva la diferencia debajo del bloque completo (tarjeta, panel o lista), fuera de su fondo, y el bloque queda fijado bajo la cabecera con `position: sticky` mientras se consume. La lista nunca se mueve dentro de su bloque, así que este nunca muestra una franja vacía. Si el bloque es más alto que la vista y su lista no cabe entera, el bloque fijado se desliza despacio entre su borde superior bajo la cabecera y su borde inferior en el de la ventana, siguiendo el paso en curso, así que siempre cubre la vista y el nodo activo queda visible. El primer nodo se activa al entrar y el último paso termina antes de quedar bajo la cabecera. En dispositivos táctiles se mantiene la altura de referencia si el ancho sigue igual y la diferencia de altura es de hasta 120 px, para que al aparecer o desaparecer la barra del navegador no salten los pasos. Los estados retroceden al subir y todo el recorrido sigue el scroll natural de la página.

Los conectores se rellenan con `scaleX` o `scaleY` según el avance. Los cinco recorridos distinguen los estados con un nodo hueco mientras el paso está pendiente, un anillo alrededor del nodo en curso y un nodo relleno con una marca de verificación al completarse. El flujo de agentes y las capas de ViajerosHub también muestran los nombres de los estados junto al nodo. La pista pendiente de ViajerosHub contrasta 4,18:1 en tema claro y 4,44:1 en oscuro. El lector de pantalla recibe el paso actual mediante `aria-current="step"` y puede leer toda la lista. Las ramas de revisión y QA conservan sus salidas condicionales.

Con alto contraste forzado se ocultan las capas decorativas del hero y del contacto. Sin JavaScript y con movimiento reducido, se muestran el contenido, los conectores rellenos y las marcas de verificación de todos los pasos. El tema y el idioma usan un fundido breve cuando el navegador admite View Transitions. Los botones responden al hover y a la pulsación, las tarjetas con enlaces resaltan el borde y el foco es visible. La copia del email anuncia su resultado en una región `aria-live`.

## Validación

El h1, el lead y el retrato se renderizan desde el primer frame. El CSS se incorpora al HTML para aplicar los estilos sin esperar una petición adicional. El retrato tiene variantes responsivas con prioridad alta y las capturas del caso se cargan de forma diferida con dimensiones declaradas.

El presupuesto del punto de control es una mediana de LCP de hasta 2214 ms en ES y 2208 ms en EN, rendimiento Lighthouse ≥ 95 y CLS objetivo ≤ 0.02. Las medianas de cada bloque y las comprobaciones de accesibilidad y enlaces se registran en el [§14 del handoff](design-plans/2026-12-rediseno-portfolio.md#14-evidencia-de-cierre-la-rellena-el-developer-o-qa).

La altura del documento se mide en Chromium a 390 px con las fuentes cargadas y tras recorrer la página completa. Issue #15 la redujo de 16 893 a 15 395 px en ES y de 16 451 a 15 003 px en EN, sin retirar contenido salvo los chips de stack duplicados del puesto.

En la issue #25, Chromium a 390 × 844 pasó de 15 364 a 15 136 px en ES (−228 px) y de 14 997 a 14 751 px en EN (−246 px), frente al commit base `aa89e8a`. El panel del flujo pasó de 899 a 848 px en ES y de 914 a 868 px en EN.
