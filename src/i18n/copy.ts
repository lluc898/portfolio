const es = {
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
