export const site = {
  name: "Sintagma",
  legalName: "Sintagma",
  description:
    "Consultoría especializada en investigación y analítica institucional, evaluación, monitoreo y participación para Chile y Latinoamérica.",
  url: import.meta.env.PUBLIC_SITE_URL ?? "https://sintagma.cl",
  email: import.meta.env.PUBLIC_CONTACT_EMAIL ?? "contacto@sintagma.cl",
  locale: "es_CL",
  region: "Chile y Latinoamérica",
} as const;

export const navigation = [
  { href: "/servicios", label: "Servicios" },
  { href: "/casos", label: "Casos" },
  { href: "/sobre-sintagma", label: "Sobre Sintagma" },
  { href: "/contacto", label: "Contacto" },
] as const;
