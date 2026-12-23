export const LOCALES = ["en", "es", "it"] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_NAMES: Record<Locale, string> = { en: "English", es: "Español", it: "Italiano" };

const en = {
  description: "Elvis Vera (TioElvis), software engineer: backend development and cybersecurity.",
  nav: { home: "Home", projects: "Projects", videos: "Videos", story: "Journey", tech: "Technologies" },
  bio: "Software engineer with a passion for security.",
  lead: "I build solid services and look for the holes before someone else finds them.",
  security: "Networks, SOC, penetration testing",
  projects: ["Latest", "Projects"],
  videos: ["Latest", "Videos"],
  story: ["My", "Journey"],
  tech: ["My", "Technologies"],
  allProjects: "All projects on GitHub",
  channel: "Visit the YouTube channel",
  noProjects: "The projects are not available right now.",
  noVideos: "The videos are not available right now.",
  docs: "Documentation",
  chooseLanguage: "Choose a language",
  close: "Close",
  school42: "A coding school with no teachers and no lectures, built on projects and peer evaluation. I followed the previous Common Core, in C and C++: algorithms, Unix systems and networks.",
  schoolIts: "Advanced technical training on protecting networks, data, web and cloud: ethical hacking, penetration testing, digital forensics and threat intelligence.",
};

export type Dictionary = typeof en;

const es: Dictionary = {
  description: "Elvis Vera (TioElvis), ingeniero de software: desarrollo backend y ciberseguridad.",
  nav: { home: "Inicio", projects: "Proyectos", videos: "Videos", story: "Trayectoria", tech: "Tecnologías" },
  bio: "Ingeniero de software apasionado por la seguridad.",
  lead: "Construyo servicios robustos y busco los fallos antes de que los encuentre otra persona.",
  security: "Redes, SOC, pentesting",
  projects: ["Últimos", "Proyectos"],
  videos: ["Últimos", "Videos"],
  story: ["Mi", "Historia"],
  tech: ["Mis", "Tecnologías"],
  allProjects: "Todos los proyectos en GitHub",
  channel: "Ir al canal de YouTube",
  noProjects: "Los proyectos no están disponibles en este momento.",
  noVideos: "Los videos no están disponibles en este momento.",
  docs: "Documentación",
  chooseLanguage: "Elige un idioma",
  close: "Cerrar",
  school42: "Escuela de programación sin profesores ni clases magistrales, basada en proyectos y evaluación entre compañeros. Cursé el anterior Common Core, en C y C++: algoritmos, sistemas Unix y redes.",
  schoolIts: "Formación técnica superior en protección de redes, datos, web y cloud: ethical hacking, pruebas de penetración, análisis forense digital e inteligencia de amenazas.",
};

const it: Dictionary = {
  description: "Elvis Vera (TioElvis), software engineer: sviluppo backend e cybersecurity.",
  nav: { home: "Home", projects: "Progetti", videos: "Video", story: "Percorso", tech: "Tecnologie" },
  bio: "Software engineer con la passione per la sicurezza.",
  lead: "Costruisco servizi solidi e cerco le falle prima che le trovi qualcun altro.",
  security: "Reti, SOC, penetration test",
  projects: ["Ultimi", "Progetti"],
  videos: ["Ultimi", "Video"],
  story: ["La mia", "Storia"],
  tech: ["Le mie", "Tecnologie"],
  allProjects: "Tutti i progetti su GitHub",
  channel: "Vai al canale YouTube",
  noProjects: "I progetti non sono disponibili al momento.",
  noVideos: "I video non sono disponibili al momento.",
  docs: "Documentazione",
  chooseLanguage: "Scegli la lingua",
  close: "Chiudi",
  school42: "Scuola di programmazione senza docenti né lezioni frontali, basata su progetti e valutazione tra pari. Ho seguito il precedente Common Core, in C e C++: algoritmi, sistemi Unix e reti.",
  schoolIts: "Percorso di alta formazione tecnica sulla protezione di reti, dati, web e cloud: ethical hacking, penetration testing, digital forensics e threat intelligence.",
};

export const UI: Record<Locale, Dictionary> = { en, es, it };

export const localePath = (locale: Locale) => (locale === "en" ? "/" : `/${locale}/`);
