const es = {
  contact: {
    label: "04 · Contacto",
    title: "¿Hablamos?",
    subtitle: "Construyamos algo que tenga sentido.",
    email: "Email",
    copy: "Copiar email",
    copied: "Copiado",
    copyLive: "Email copiado al portapapeles",
    copyError: "No se ha podido copiar. Usa el enlace del email.",
  },
  footer: {
    built: "Hecho con Astro",
    history: "Historial de cambios",
    top: "Volver arriba ↑",
  },
  notFound: {
    title: "Esta ruta no lleva a ninguna parte.",
    body: "La página que buscas no existe o ha cambiado de dirección.",
    home: "Volver al portfolio",
  },
  experience: {
    label: "02 · Experiencia",
    title: "Trabajo profesional sobre sistemas que deben seguir funcionando.",
    profile: {
      title: "Sobre mí",
      paragraphs: [
        "Soy Software Engineer especializado en desarrollo web. Desde 2022 trabajo en aplicaciones utilizadas en entornos reales, participando tanto en backend como en frontend y en la evolución continua de sistemas existentes.",
        "He desarrollado un conocimiento amplio del sector hotelero trabajando en productos para hoteles, motores de reserva e integraciones con canales y proveedores externos como Booking y GIATA. Me interesa entender ese contexto antes de cambiar el código: cómo encaja una pieza, qué puede romperse y cómo comprobar que la solución responde al problema real.",
      ],
      facts: [
        {
          label: "Enfoque",
          value: "Backend + Frontend",
        },
        {
          label: "Entorno",
          value: "Aplicaciones web en producción",
        },
        {
          label: "Sector",
          value: "Tecnología hotelera",
        },
        {
          label: "Base",
          value: "España",
        },
        {
          label: "Idiomas",
          value: "Castellano · Catalán · Inglés",
        },
      ],
    },
    role: {
      period: "07/2022 — Actualidad",
      paragraphs: [
        "Desde 2022 desarrollo y evoluciono productos web para el sector hotelero. Trabajo sobre aplicaciones existentes que deben seguir funcionando mientras incorporan nuevas funcionalidades, integraciones y cambios de producto.",
        "Mi ámbito abarca servicios backend, interfaces frontend, persistencia de datos y comunicación con sistemas externos. Esto requiere entender el flujo completo antes de modificarlo y comprobar el comportamiento después de cada cambio.",
      ],
      areas: "Áreas de contribución profesional",
      responsibilities: [
        {
          title: "Evolución de producto",
          body: "Mantenimiento, diagnóstico e implementación de funcionalidades en productos para hoteles y motores de reserva.",
        },
        {
          title: "Integraciones externas",
          body: "Implementación de flujos de consulta, transformación y envío de datos entre proveedores como Booking y GIATA.",
        },
        {
          title: "Entrega full-stack",
          body: "Desarrollo backend con Python, Django y Flask; frontend con React y JavaScript; persistencia con MySQL y MongoDB.",
        },
        {
          title: "Desarrollo asistido por IA",
          body: "Uso de agentes, skills y ciclos de revisión para implementar, verificar, revisar seguridad y cubrir el comportamiento con pruebas.",
        },
      ],
    },
    integration: {
      label: "Caso profesional anonimizado",
      type: "APIs externas · Sincronización de datos",
      title: "Un flujo para conectar dos modelos de datos distintos.",
      intro: "Implementé una integración que consulta la API oficial de Booking desde un sistema externo, transforma los datos recibidos al contrato esperado por GIATA y los envía para completar la sincronización.",
      flowLabel: "Flujo de sincronización entre Booking y GIATA",
      flow: [
        {
          title: "Recoger los datos",
          body: "El sistema de origen consulta la API oficial de Booking y obtiene la información que debe sincronizarse.",
        },
        {
          title: "Adaptar el contrato",
          body: "Un transformer dedicado convierte y organiza los datos de Booking según la estructura requerida por GIATA.",
        },
        {
          title: "Completar la sincronización",
          body: "El payload transformado se envía a GIATA, cerrando el flujo entre ambos proveedores externos.",
        },
      ],
      evidence: [
        {
          title: "Mi responsabilidad",
          body: "Implementación del recorrido completo de sincronización: consulta, transformación y envío de los datos.",
        },
        {
          title: "Decisión técnica",
          body: "Aislar la adaptación en un transformer para separar los contratos de Booking y GIATA del resto del sistema.",
        },
        {
          title: "Resultado",
          body: "Un flujo definido de pull, transformación y push para sincronizar información entre los dos proveedores.",
        },
      ],
      concepts: "Conceptos aplicados en la integración",
      apiIntegration: "Integración de APIs",
      confidentiality: "Se omiten nombres internos, arquitectura y datos operativos por confidencialidad.",
    },
    ownCode: "Además de configurar agentes, escribo código: en Dingus desarrollo y mantengo un motor de reservas con Django, Python, JavaScript, HTML/Jinja, Sass, CSS, MySQL y Apache, y un producto para la gestión de canales, hoteles e integraciones con React, Flask y MongoDB.",
    // Source for ownCode: CV experience section.
    stack: {
      data: "Datos",
      tools: "Infraestructura y herramientas",
      ai: "Desarrollo asistido por IA",
      agents: "Agentes",
      loops: "Loops de trabajo iterativos",
    },
  },
  nomads: {
    label: "03 · Caso de estudio",
    title: "Nomads: producto web y móvil (proyecto personal)",
    chips: ["En evolución", "ViajerosHub"],
    lead: "ViajerosHub es una plataforma web y móvil para descubrir, crear y compartir viajes en grupo.",
    aboutLink: "Qué es ViajerosHub · README",
    ctaRepo: "Ver repositorio y README",
    ctaDemo: "Abrir demo de pruebas",
    demoNotice: "Entorno de pruebas compartido del proyecto; no es una demo aislada ni un servicio de producción.",
    images: {
      desktop: "Portada de Nomads (ViajerosHub) con el buscador de viajes",
      mobile: "Portada de Nomads en una pantalla móvil de 390 px",
      caption: "Capturas del entorno de pruebas público",
    },
    problem: {
      title: "El problema",
      body: "Está pensada para quienes buscan compañeros para una ruta y quieren organizar fechas, presupuesto, plazas y enlaces de reserva en un mismo viaje.",
    },
    product: {
      title: "El producto",
      features: [
        "Búsqueda por origen, destino y fechas exactas o mes flexible, con filtros de presupuesto y plazas.",
        "Viajes públicos o privados. En los privados se solicita unirse y el creador acepta o rechaza.",
        "Chat y notificaciones en tiempo real (SSE) y notificaciones push en la app.",
        "Inicio de sesión con Google en web y móvil.",
        "Interfaz en {languages} idiomas.",
        "Enlaces de reserva a proveedores externos. La compra se completa con el proveedor.",
      ],
    },
    architecture: {
      title: "Arquitectura: un monorepo para web y móvil",
      body: "El repositorio usa pnpm y Turborepo, con web y API en Next.js y una app móvil en Expo/React Native que consume la API con un cliente HTTP tipado.",
      readme: "Arquitectura · README",
      layers: {
        clients: "Clientes",
        packages: "Paquetes",
        base: "Base",
      },
      nodes: {
        web: "Next.js: web y API",
        mobile: "Expo / React Native",
        e2e: "Playwright",
        api: "Cliente HTTP tipado",
        ui: "Tokens compartidos",
        shared: "Zod, i18n y lógica",
        database: "Drizzle + PostgreSQL",
      },
      uses: "Usa",
      caption: "Fuente: diagrama de arquitectura del README de Nomads",
    },
    contracts: {
      title: "Validación en los límites de la API",
      before: "Los contratos Zod y la lógica compartida viven en ",
      after: "; varias respuestas de la API se validan con esquemas compartidos y se cubren con pruebas de contrato.",
      link: "PR #{pr} · esquemas y pruebas de contrato",
    },
    deploy: {
      title: "Comprobaciones antes y después del despliegue",
      body: "GitHub Actions ejecuta format, lint, typecheck, tests y build en cada PR. Vitest y Playwright cubren las pruebas automatizadas; tras desplegar el entorno de pruebas, se ejecutan pruebas E2E de solo lectura.",
      readme: "Pruebas y CI · README",
      pr: "PR #{pr} · E2E de solo lectura",
    },
    quality: {
      title: "Calidad verificable",
      ci: "CI en cada PR",
      ciBody: "GitHub Actions ejecuta estas comprobaciones en cada pull request hacia main. Por defecto, las pruebas E2E de solo lectura se ejecutan tras cada despliegue web al entorno de pruebas.",
      ciLink: "Workflow de CI de Nomads",
      audit: "issues de dos auditorías (seguridad y calidad), cerradas cada una con su PR.",
      auditLink: "Auditorías de Nomads",
      merged: "PR integradas",
      closed: "issues cerradas",
      counted: "recuento en GitHub a",
    },
    team: {
      title: "Cómo lo construyo",
      body: "Defino tareas y criterios en GitHub. Para los filtros de búsqueda pedí que solo se mostraran viajes activos por defecto. Configuro el equipo, sus reglas y sus controles de CI, revisión y QA.",
      link: "Ver cómo trabaja el equipo ↑",
    },
    more: "Más proyectos en GitHub",
  },
  opensInNewTab: "se abre en una pestaña nueva",
  replay: "Repetir",
  ai: {
    label: "01 · IA y orquestación",
    title: "Equipos de agentes de IA, con ingeniería alrededor.",
    intro: "Uso Claude Code a diario y Codex en paralelo. En Dingus desarrollo con asistencia de IA mediante Claude CLI desde terminal, con agentes, skills, ciclos de revisión, controles de seguridad y pruebas. Además, configuro y opero equipos de agentes sobre Orca y OpenClaw: diseño sus roles, sus reglas y sus puertas de calidad, y escribo mis propias skills y agentes.",
    roles: {
      title: "Qué hago yo / qué hacen los agentes",
      groups: [
        {
          label: "Yo",
          items: [
            "Diseño y configuro el equipo de agentes: sus roles, sus reglas y sus puertas de calidad (CI, revisión y QA).",
            "Escribo skills y agentes propios.",
            "Configuro y opero los equipos sobre Orca y OpenClaw.",
          ],
        },
        {
          label: "Los agentes",
          items: [
            "Ejecutan el flujo de forma autónoma: planifican, implementan, revisan, prueban, integran y despliegan.",
            "Encolan los bugs que encuentran.",
            "Las auditorías generan sus issues y se resuelven, cada una en su PR.",
          ],
        },
      ],
    },
    flow: {
      title: "Cómo trabaja el equipo que configuro",
      body: "En Orca configuro equipos con Tech Lead, Developer, Reviewer y QA, usando modelos de Claude y Codex. La revisión y la QA se hacen entre agentes en la plataforma de orquestación; en GitHub queda la traza pública: issue, PR, CI obligatoria y merge.",
      qualityGate: "Puerta de calidad",
      rulesTitle: "Reglas del equipo",
      rules: ["Nunca secretos", "Nunca force push", "Fuentes citadas", "Solo se integra por PR"],
      replay: "Repetir el flujo",
      steps: {
        queue: {
          title: "Cola",
          body: "Issues con prioridades: tareas, hallazgos de auditorías y bugs que encuentran los propios agentes. Las automatizaciones programadas comprueban antes si hay trabajo.",
        },
        lead: {
          title: "Tech Lead",
          body: "Planifica la tarea y coordina al equipo.",
        },
        develop: {
          title: "Developer",
          body: "Implementa en una rama aislada y abre la PR.",
        },
        review: {
          title: "Reviewer",
          body: "La revisión entre agentes ocurre en la plataforma de orquestación; GitHub conserva el registro de la PR.",
          loop: "Cambios pedidos → Developer",
        },
        qa: {
          title: "QA",
          body: "La QA entre agentes ocurre en la plataforma de orquestación; en GitHub quedan la PR y sus resultados de CI.",
          loop: "Bugs encontrados → Cola",
        },
        ci: {
          title: "CI obligatoria",
          body: "main protegida: solo entra lo que pasa la CI en una PR.",
        },
        deploy: {
          title: "Merge y despliegue",
          body: "Merge a main y despliegue automático.",
        },
      },
    },
    meta: {
      title: "Esta web también la mantengo con este equipo",
      body: "La revisión y la QA se hacen entre agentes en la plataforma de orquestación. En GitHub queda la traza pública de cada cambio: issue, PR, CI obligatoria y merge.",
      links: {
        portfolioPrs: "PR del portfolio",
        nomadsPrs: "PR de Nomads",
        portfolioCi: "Workflow de CI de este portfolio",
      },
      runTitle: "Ejecución real · Este portfolio",
      steps: {
        auditIssue: "Pido una auditoría del portfolio",
        nomadsIssue: "La auditoría encola «Incorporar Nomads»",
        auditReport: "Informe con review-portfolio",
        implementation: "Implementación · CI ✓",
        published: "Merge a main → producción",
      },
    },
    task: {
      title: "Una tarea real",
      summary: "Los agentes revisan y hacen QA en la plataforma de orquestación; GitHub deja la traza pública: issue, PR, CI obligatoria y merge.",
      stat: "min de la issue {issue} al merge en la app móvil",
      steps: {
        webIssue: "Pido filtros por precio, integrantes, plazas y viajes expirados.",
        webPr: "Filtros en la web y la API, con pruebas.",
        webMerge: "La PR {pr} entra en main.",
        mobileIssue: "Un agente encola los filtros (`origen:bot`).",
        mobilePr: "QA en dispositivo pendiente según la PR.",
        mobileMerge: "Web, API y app con filtros.",
      },
    },
    capabilities: {
      title: "Cómo uso estas herramientas",
      cards: [
        {
          label: "Uso diario",
          title: "Claude Code",
          items: [
            "Agentes y subagentes con responsabilidades definidas",
            "Skills propias reutilizables",
            "Loops y tareas recurrentes",
            "Hooks y MCP",
            "Worktrees aislados por tarea",
            "Gestión de contexto y permisos",
          ],
        },
        {
          label: "En paralelo",
          title: "Codex",
          items: [
            "Trabajo en paralelo a Claude",
            "Niveles de razonamiento según la tarea",
            "Elijo modelos más potentes para coordinar y revisar, y modelos de código para implementar y hacer QA",
          ],
        },
        {
          label: "Criterio",
          title: "Elegir modelo por tarea",
          items: [
            "Elijo según calidad, coste, velocidad y contexto, entre las familias Claude (Opus, Sonnet, Haiku, Fable) y GPT en Codex",
            "Elijo para la revisión una familia de modelos distinta a la del desarrollador",
          ],
        },
      ],
    },
    skills: {
      title: "Skills y agentes propios",
      intro: "Escribo como skills y agentes versionados las instrucciones que reutilizo. Este rediseño lo planificó uno y lo revisó otro.",
      caption: "Extracto de la skill review-portfolio",
      rows: [
        ["Skill", "review-portfolio"],
        ["Propósito", "Audita portfolios desde la perspectiva de recruiter, hiring manager y UX/UI."],
        ["Método", "Problema → Solución → Decisiones → Resultado"],
        ["Evidencia", "Observado · Inferido · Recomendado"],
        ["Regla", "No inventar datos."],
      ],
      auditLabel: "Usada en",
      auditLink: "Auditoría de este portfolio (dic. 2026)",
      examples: [
        {
          title: "Selección técnica",
          type: "Skill + agente",
          body: "Una skill de selección técnica que evalúa ofertas y candidatos con criterios basados en evidencia.",
        },
        {
          title: "senior-product-designer",
          type: "Agente",
          body: "Revisa UI/UX y entrega un plan de implementación para el agente de desarrollo. Preparó el plan de este rediseño.",
        },
        {
          title: "improve-ui",
          type: "Skill adaptada",
          body: "Flujo de revisión de interfaces adaptado de skills open source (ibelick/ui-skills y microsoft/skills).",
        },
      ],
    },
    closing: "Lo que ves aquí está en GitHub.",
    experience: "Ver mi experiencia →",
  },
  hero: {
    eyebrow: "Software Engineer · España",
    title: ["Lluc Bosch", "Ramis."],
    lead: "Soy Software Engineer en Dingus desde 07/2022: desarrollo y evoluciono producto web para el sector hotelero con Python, Django, Flask, React y JavaScript, del backend al frontend. Además, diseño y opero equipos de agentes de IA que planifican, implementan, revisan y despliegan software con CI obligatoria.",
    ctaPrimary: "Ver cómo trabajo con IA",
    ctaCv: "Descargar CV",
    ctaExperience: "Ver experiencia ↓",
    portraitAlt: "Retrato de Lluc Bosch Ramis",
    roleLine: "Dingus · 07/2022 — hoy",
    proof: {
      integration: "Integración Booking → GIATA",
      automation: "Agentes, skills y automatizaciones",
    },
    links: { email: "Email", linkedin: "LinkedIn ↗", github: "GitHub ↗" },
  },
  navigation: {
    main: "Navegación principal",
    mobile: "Navegación móvil",
    ai: "IA",
    experience: "Experiencia",
    nomads: "Nomads",
    contact: "Contacto",
    cv: "CV",
    downloadCv: "Descargar CV",
    menu: "Menú",
    lightMode: "Activar modo claro",
    darkMode: "Activar modo oscuro",
    changeTheme: "Cambiar tema",
    brandLabel: "LB · Lluc Bosch Ramis · Ir al inicio",
    languageLabel: "View this page in English",
    languageCode: "EN",
    languagePath: "/en",
    languageTag: "en",
  },
};

type Copy = typeof es;
type Locale = "es" | "en";

const en = {
  contact: {
    label: "04 · Contact",
    title: "Let's talk.",
    subtitle: "Let's build something that makes sense.",
    email: "Email",
    copy: "Copy email",
    copied: "Copied",
    copyLive: "Email copied to clipboard",
    copyError: "Couldn't copy. Use the email link.",
  },
  footer: {
    built: "Built with Astro",
    history: "Change history",
    top: "Back to top ↑",
  },
  notFound: {
    title: "This route doesn't lead anywhere.",
    body: "The page you're looking for doesn't exist or has moved.",
    home: "Back to the portfolio",
  },
  experience: {
    label: "02 · Experience",
    title: "Professional work on systems that must keep running.",
    profile: {
      title: "About me",
      paragraphs: [
        "I am a Software Engineer specialising in web development. Since 2022, I have worked on applications used in real-world environments, contributing across backend and frontend and to the continuous evolution of existing systems.",
        "I have developed broad hospitality-industry knowledge by working on hotel products, booking engines, and integrations with external channels and providers such as Booking and GIATA. I make a point of understanding that context before changing the code: how each piece fits, what might break, and how to verify that the solution addresses the real problem.",
      ],
      facts: [
        {
          label: "Focus",
          value: "Backend + Frontend",
        },
        {
          label: "Environment",
          value: "Production web applications",
        },
        {
          label: "Industry",
          value: "Hospitality technology",
        },
        {
          label: "Based in",
          value: "Spain",
        },
        {
          label: "Languages",
          value: "Spanish · Catalan · English",
        },
      ],
    },
    role: {
      period: "07/2022 — Present",
      paragraphs: [
        "Since 2022, I have built and evolved web products for the hospitality industry. I work on existing applications that must remain operational while new features, integrations, and product changes are introduced.",
        "My scope spans backend services, frontend interfaces, data persistence, and communication with external systems. This requires understanding the complete flow before modifying it and verifying behaviour after every change.",
      ],
      areas: "Areas of professional contribution",
      responsibilities: [
        {
          title: "Product evolution",
          body: "Maintenance, diagnosis, and feature development for hotel products and booking engines.",
        },
        {
          title: "External integrations",
          body: "Implementation of data retrieval, transformation, and delivery flows between providers such as Booking and GIATA.",
        },
        {
          title: "Full-stack delivery",
          body: "Backend development with Python, Django, and Flask; frontend with React and JavaScript; persistence with MySQL and MongoDB.",
        },
        {
          title: "AI-assisted development",
          body: "Use of agents, skills, and review cycles to implement, verify, review security, and cover behaviour with tests.",
        },
      ],
    },
    integration: {
      label: "Anonymised professional case study",
      type: "External APIs · Data synchronisation",
      title: "A flow connecting two different data models.",
      intro: "I implemented an integration that queries the official Booking API from an external system, transforms the received data into the contract expected by GIATA, and sends it to complete the synchronisation.",
      flowLabel: "Synchronisation flow between Booking and GIATA",
      flow: [
        {
          title: "Retrieve the data",
          body: "The source system queries the official Booking API and retrieves the information to be synchronised.",
        },
        {
          title: "Adapt the contract",
          body: "A dedicated transformer converts and organises Booking data according to the structure required by GIATA.",
        },
        {
          title: "Complete the synchronisation",
          body: "The transformed payload is sent to GIATA, completing the flow between both external providers.",
        },
      ],
      evidence: [
        {
          title: "My responsibility",
          body: "Implementation of the complete synchronisation journey: data retrieval, transformation, and delivery.",
        },
        {
          title: "Technical decision",
          body: "Isolate the adaptation in a transformer to separate the Booking and GIATA contracts from the rest of the system.",
        },
        {
          title: "Outcome",
          body: "A defined pull, transform, and push flow for synchronising information between the two providers.",
        },
      ],
      concepts: "Concepts applied in the integration",
      apiIntegration: "API integration",
      confidentiality: "Internal names, architecture, and operational data are omitted for confidentiality.",
    },
    ownCode: "Beyond configuring agents, I write code: at Dingus I build and maintain a booking engine with Django, Python, JavaScript, HTML/Jinja, Sass, CSS, MySQL and Apache, and a product for managing channels, hotels and integrations with React, Flask and MongoDB.",
    // Source for ownCode: CV experience section.
    stack: {
      data: "Data",
      tools: "Infrastructure and tools",
      ai: "AI-assisted development",
      agents: "Agents",
      loops: "Iterative work loops",
    },
  },
  nomads: {
    label: "03 · Case study",
    title: "Nomads: a web and mobile product (personal project)",
    chips: ["In progress", "ViajerosHub"],
    lead: "ViajerosHub is a web and mobile platform to discover, create and share group trips.",
    aboutLink: "What is ViajerosHub · README",
    ctaRepo: "View repository and README",
    ctaDemo: "Open test demo",
    demoNotice: "A shared project test environment; it is not an isolated demo or a production service.",
    images: {
      desktop: "Nomads (ViajerosHub) homepage with travel search",
      mobile: "Nomads homepage on a 390 px mobile screen",
      caption: "Screenshots from the public test environment",
    },
    problem: {
      title: "The problem",
      body: "It is designed for people looking for companions for a route who want to organize dates, budget, places and booking links in a single trip.",
    },
    product: {
      title: "The product",
      features: [
        "Search by origin, destination and exact dates or flexible month, with filters for budget and available places.",
        "Public or private trips. For private ones, people request to join and the creator accepts or declines.",
        "Real-time chat and notifications (SSE), plus push notifications in the app.",
        "Google sign-in on web and mobile.",
        "Interface in {languages} languages.",
        "Booking links to external providers. Travellers complete purchases with the provider.",
      ],
    },
    architecture: {
      title: "Architecture: one monorepo for web and mobile",
      body: "The repository uses pnpm and Turborepo, with the web app and API in Next.js and a mobile app in Expo/React Native that consumes the API through a typed HTTP client.",
      readme: "Architecture · README",
      layers: {
        clients: "Clients",
        packages: "Packages",
        base: "Base",
      },
      nodes: {
        web: "Next.js: web app and API",
        mobile: "Expo / React Native",
        e2e: "Playwright",
        api: "Typed HTTP client",
        ui: "Shared tokens",
        shared: "Zod, i18n and logic",
        database: "Drizzle + PostgreSQL",
      },
      uses: "Uses",
      caption: "Source: Nomads README architecture diagram",
    },
    contracts: {
      title: "Validation at the API boundary",
      before: "Zod contracts and shared logic live in ",
      after: "; several API responses are validated with shared schemas and covered by contract tests.",
      link: "PR #{pr} · schemas and contract tests",
    },
    deploy: {
      title: "Checks before and after deployment",
      body: "GitHub Actions runs format, lint, typecheck, tests, and build on every PR. Vitest and Playwright cover automated tests; after the test environment is deployed, read-only E2E tests run.",
      readme: "Testing and CI · README",
      pr: "PR #{pr} · read-only E2E",
    },
    quality: {
      title: "Verifiable quality",
      ci: "CI on every PR",
      ciBody: "GitHub Actions runs these checks on every pull request to main. Read-only E2E tests run by default after each web deployment to the test environment.",
      ciLink: "Nomads CI workflow",
      audit: "issues from two audits (security and quality), each closed with its own PR.",
      auditLink: "Nomads audits",
      merged: "merged PRs",
      closed: "closed issues",
      counted: "counted on GitHub on",
    },
    team: {
      title: "How I build it",
      body: "I define tasks and criteria in GitHub. For the search filters, I asked to show only active trips by default. I configure the team, its rules and its CI, review and QA gates.",
      link: "See how the team works ↑",
    },
    more: "More projects on GitHub",
  },
  opensInNewTab: "opens in a new tab",
  replay: "Replay",
  ai: {
    label: "01 · AI & orchestration",
    title: "Teams of AI agents, wrapped in engineering.",
    intro: "I use Claude Code every day and Codex alongside it. At Dingus I do AI-assisted development with Claude CLI from the terminal, using agents, skills, review cycles, security checks and tests. I also configure and run teams of agents on Orca and OpenClaw: I design their roles, rules and quality gates, and I write my own skills and agents.",
    roles: {
      title: "What I do / what the agents do",
      groups: [
        {
          label: "Me",
          items: [
            "I design and configure the agent team: its roles, rules and quality gates (CI, review and QA).",
            "I write my own skills and agents.",
            "I configure and run the teams on Orca and OpenClaw.",
          ],
        },
        {
          label: "The agents",
          items: [
            "Run the flow autonomously: they plan, implement, review, test, merge and deploy.",
            "Queue the bugs they find.",
            "Audits create their own issues, each resolved in its own PR.",
          ],
        },
      ],
    },
    flow: {
      title: "How the team I configure works",
      body: "In Orca I configure teams with Tech Lead, Developer, Reviewer and QA roles, using Claude and Codex models. Agents review and run QA within the orchestration platform; GitHub keeps the public trail: issue, PR, required CI and merge.",
      qualityGate: "Quality gate",
      rulesTitle: "Team rules",
      rules: ["Never secrets", "Never force-push", "Sources cited", "Changes land only via PR"],
      replay: "Replay the flow",
      steps: {
        queue: {
          title: "Queue",
          body: "Prioritised issues: tasks, audit findings and bugs the agents find themselves. Scheduled automations check first whether there is work to do.",
        },
        lead: {
          title: "Tech Lead",
          body: "Plans the task and coordinates the team.",
        },
        develop: {
          title: "Developer",
          body: "Implements on an isolated branch and opens the PR.",
        },
        review: {
          title: "Reviewer",
          body: "Agent review happens in the orchestration platform; GitHub keeps the PR record.",
          loop: "Changes requested → Developer",
        },
        qa: {
          title: "QA",
          body: "Agent QA happens in the orchestration platform; GitHub keeps the PR and its CI results.",
          loop: "Bugs found → Queue",
        },
        ci: {
          title: "Required CI",
          body: "Protected main: only what passes CI in a PR gets in.",
        },
        deploy: {
          title: "Merge & deploy",
          body: "Merge to main and automatic deployment.",
        },
      },
    },
    meta: {
      title: "I maintain this site with this team too",
      body: "Agent review and QA happen in the orchestration platform. GitHub keeps the public trail for each change: issue, PR, required CI and merge.",
      links: {
        portfolioPrs: "Portfolio PRs",
        nomadsPrs: "Nomads PRs",
        portfolioCi: "This portfolio's CI workflow",
      },
      runTitle: "Real run · This portfolio",
      steps: {
        auditIssue: "I request a portfolio audit",
        nomadsIssue: "The audit queues “Add Nomads”",
        auditReport: "Report with review-portfolio",
        implementation: "Implementation · CI ✓",
        published: "Merged to main → production",
      },
    },
    task: {
      title: "One real task",
      summary: "Agents review and run QA on the orchestration platform; GitHub keeps the public trail: issue, PR, required CI and merge.",
      stat: "min from issue {issue} to the mobile merge",
      steps: {
        webIssue: "I ask for filters by price, members, seats and expired trips.",
        webPr: "Filters in the web app and API, with tests.",
        webMerge: "PR {pr} lands in main.",
        mobileIssue: "An agent queues the filters (`origen:bot`).",
        mobilePr: "Device QA is pending per the PR.",
        mobileMerge: "Web, API and app with filters.",
      },
    },
    capabilities: {
      title: "How I use these tools",
      cards: [
        {
          label: "Daily driver",
          title: "Claude Code",
          items: [
            "Agents and subagents with defined responsibilities",
            "My own reusable skills",
            "Loops and recurring tasks",
            "Hooks and MCP",
            "Isolated worktrees per task",
            "Context and permission management",
          ],
        },
        {
          label: "In parallel",
          title: "Codex",
          items: [
            "I use Codex alongside Claude",
            "Reasoning levels matched to the task",
            "I use stronger models to coordinate and review, and coding models to implement and run QA",
          ],
        },
        {
          label: "Judgement",
          title: "Picking the model for the task",
          items: [
            "I choose by quality, cost, speed and context, across the Claude families (Opus, Sonnet, Haiku, Fable) and GPT in Codex",
            "I pick a different model family for the reviewer than for the developer",
          ],
        },
      ],
    },
    skills: {
      title: "My own skills and agents",
      intro: "I write the instructions I reuse as versioned skills and agents. This redesign was planned by one and reviewed by another.",
      caption: "Excerpt from the review-portfolio skill",
      rows: [
        ["Skill", "review-portfolio"],
        ["Purpose", "Audits portfolios from a recruiter, hiring manager and UX/UI perspective."],
        ["Method", "Problem → Solution → Decisions → Result"],
        ["Evidence", "Observed · Inferred · Recommended"],
        ["Rule", "Never invent data."],
      ],
      auditLabel: "Used in",
      auditLink: "Audit of this portfolio (Dec 2026)",
      examples: [
        {
          title: "Technical hiring",
          type: "Skill + agent",
          body: "A technical-hiring skill that evaluates roles and candidates against evidence-based criteria.",
        },
        {
          title: "senior-product-designer",
          type: "Agent",
          body: "Reviews UI/UX and hands a build plan to the developer agent. It prepared the plan for this redesign.",
        },
        {
          title: "improve-ui",
          type: "Adapted skill",
          body: "Interface review workflow adapted from open-source skills (ibelick/ui-skills and microsoft/skills).",
        },
      ],
    },
    closing: "You can find this work on GitHub.",
    experience: "See my experience →",
  },
  hero: {
    eyebrow: "Software Engineer · Spain",
    title: ["Lluc Bosch", "Ramis."],
    lead: "I've been a Software Engineer at Dingus since 07/2022, building and evolving web products for the hospitality industry with Python, Django, Flask, React and JavaScript, from backend to frontend. I also design and run teams of AI agents that plan, implement, review and ship software behind required CI.",
    ctaPrimary: "See how I work with AI",
    ctaCv: "Download CV",
    ctaExperience: "See experience ↓",
    portraitAlt: "Portrait of Lluc Bosch Ramis",
    roleLine: "Dingus · 07/2022 — present",
    proof: {
      integration: "Booking → GIATA integration",
      automation: "Agents, skills and automations",
    },
    links: { email: "Email", linkedin: "LinkedIn ↗", github: "GitHub ↗" },
  },
  navigation: {
    main: "Main navigation",
    mobile: "Mobile navigation",
    ai: "AI",
    experience: "Experience",
    nomads: "Nomads",
    contact: "Contact",
    cv: "CV",
    downloadCv: "Download CV",
    menu: "Menu",
    lightMode: "Enable light mode",
    darkMode: "Enable dark mode",
    changeTheme: "Change theme",
    brandLabel: "LB · Lluc Bosch Ramis · Go to the top",
    languageLabel: "Ver esta página en español",
    languageCode: "ES",
    languagePath: "/",
    languageTag: "es",
  },
} satisfies Copy;

export const copy = { es, en } satisfies Record<Locale, Copy>;
export type { Copy, Locale };
