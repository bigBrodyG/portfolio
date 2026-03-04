import type { Language } from "@/contexts/language-context";

type NavKey = "home" | "projects" | "learning" | "about" | "contact";

type TranslationSchema = {
  navigation: Record<NavKey, string>;
  hero: {
    availability: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
};

export const translations: Record<Language, TranslationSchema> = {
  en: {
    navigation: {
      home: "Home",
      projects: "Projects",
      learning: "Learning & Growth",
      about: "About",
      contact: "Contact",
    },
    hero: {
      availability: "Available for new projects",
      headline: "Giordano Fornari",
      description:
        "My passion has always been figuring things out—whether it's a science competition, a cybersecurity challenge, or an electronics project. I love the process of building, breaking, and learning, and I channel that energy into creating things that are both innovative and secure.",
      primaryCta: "Explore My Work",
      secondaryCta: "Get in Touch",
    },
  },
  it: {
    navigation: {
      home: "Home",
      projects: "Progetti",
      learning: "Percorso & Crescita",
      about: "Chi Sono",
      contact: "Contatti",
    },
    hero: {
      availability: "Disponibile per nuovi progetti",
      headline: "Giordano Fornari",
      description:
        "La mia passione è sempre stata capire come funzionano le cose—che sia una gara scientifica, una sfida di cybersecurity o un progetto di elettronica. Amo costruire, smontare e imparare, trasformando questa energia in soluzioni innovative e sicure.",
      primaryCta: "Esplora i miei lavori",
      secondaryCta: "Contattami",
    },
  },
};

export type Translation = (typeof translations)[Language];

export function resolveTranslation(language: Language) {
  return translations[language] ?? translations.en;
}
