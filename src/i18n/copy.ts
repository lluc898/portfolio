const es = {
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
      body: "En Orca, una plataforma autoalojada, cada proyecto tiene su propio equipo: Tech Lead, Developer, Reviewer y QA, con modelos de Claude y de Codex. El flujo es autónomo de principio a fin, con CI obligatoria, main protegida e integración solo por PR.",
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
          body: "Revisa el código con una familia de modelos distinta a la del autor.",
          loop: "Cambios pedidos → Developer",
        },
        qa: {
          title: "QA",
          body: "Valida con pruebas y capturas.",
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
      body: "Mantengo esta web y Nomads con el equipo de agentes que he descrito: cada cambio es una PR pública que puedes revisar.",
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
      title: "Una tarea real, de principio a fin",
      summary: "Pido filtros en los resultados de búsqueda de Nomads. El equipo los implementa en la web y la API, un agente encola la misma función para la app móvil y las dos PR se integran con la CI en verde.",
      stat: "min de la issue {issue} al merge en la app móvil",
      steps: {
        webIssue: "Pido filtros por precio, integrantes, plazas y viajes expirados.",
        webPr: "Filtros en la web y la API, con pruebas.",
        webMerge: "La PR {pr} entra en main.",
        mobileIssue: "Un agente encola los mismos filtros para la app móvil.",
        mobilePr: "Filtros en la app móvil.",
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
        {
          label: "Sistemas",
          title: "Orquestación multiagente",
          items: [
            "Configuro y opero equipos de agentes sobre Orca y OpenClaw",
            "En Orca configuro un equipo por proyecto, en una plataforma autoalojada",
            "Cola de tareas en GitHub Issues con prioridades",
            "Flujo plan → implementación → revisión → QA → merge → despliegue",
          ],
        },
        {
          label: "Control",
          title: "Calidad y seguridad",
          items: [
            "CI obligatoria",
            "main protegida e integración solo por PR",
            "Revisión y QA como puertas antes del merge",
            "Nunca secretos, nunca force push, fuentes citadas",
          ],
        },
        {
          label: "Automatización",
          title: "Trabajo que se encola solo",
          items: [
            "Automatizaciones programadas que comprueban antes si hay trabajo",
            "Auditorías que generan y resuelven sus propias issues",
            "Los agentes encolan los bugs que encuentran",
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
      body: "In Orca, a self-hosted platform, each project has its own team: Tech Lead, Developer, Reviewer and QA, using Claude and Codex models. The flow is autonomous end to end, with required CI, a protected main branch and changes landing only via PR.",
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
          body: "Reviews the code with a different model family from the author's.",
          loop: "Changes requested → Developer",
        },
        qa: {
          title: "QA",
          body: "Validates with tests and screenshots.",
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
      body: "I maintain this site and Nomads with the agent team described above: every change is a public PR you can check.",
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
      title: "One real task, end to end",
      summary: "I ask for filters on the Nomads search results. The team implements them in the web app and the API, an agent queues the same feature for the mobile app, and both PRs are merged with green CI.",
      stat: "min from issue {issue} to the mobile merge",
      steps: {
        webIssue: "I ask for filters by price, members, seats and expired trips.",
        webPr: "Filters in the web app and API, with tests.",
        webMerge: "PR {pr} lands in main.",
        mobileIssue: "An agent queues the same filters for the mobile app.",
        mobilePr: "Filters in the mobile app.",
        mobileMerge: "Web, API and app all have filters.",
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
        {
          label: "Systems",
          title: "Multi-agent orchestration",
          items: [
            "I configure and run agent teams on Orca and OpenClaw",
            "I configure one team per project on self-hosted Orca",
            "Task queue in prioritised GitHub Issues",
            "Plan → implement → review → QA → merge → deploy flow",
          ],
        },
        {
          label: "Control",
          title: "Quality and safety",
          items: [
            "Required CI",
            "Protected main, changes only via PR",
            "Review and QA as gates before merge",
            "Never secrets, never force-push, sources cited",
          ],
        },
        {
          label: "Automation",
          title: "Work that queues itself",
          items: [
            "Scheduled automations that check first whether there is work",
            "Audits that create and resolve their own issues",
            "Agents queue the bugs they find",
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
