/**
 * Configuración centralizada de Forja Digital.
 *
 * Regla de arquitectura: Ningún componente debe duplicar enlaces de redes,
 * nombres de marca, paleta base o rutas de navegación. Todo se importa desde aquí.
 */

export interface NavItem {
  label: string;
  href: string;
}

export const BLOG_CATEGORIES = [
  "React",
  "JavaScript",
  "TypeScript",
  "Desarrollo web",
  "Tutoriales",
  "Programación",
  "Tecnología",
  "Open Source",
  "Negocios digitales",
  "Eventos",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export const CONTACT_REASONS = [
  "Servicios",
  "Colaboraciones",
  "Eventos",
  "Proyectos",
  "Consultas generales",
] as const;

export type ContactReason = (typeof CONTACT_REASONS)[number];

export const PROJECT_STATUSES = [
  "En desarrollo",
  "Disponible",
  "Archivado",
  "Experimental",
] as const;

export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const siteConfig = {
  name: "Forja Digital",
  tagline: "Construimos, aprendemos y transformamos ideas en tecnología.",
  description:
    "Forja Digital es un espacio dedicado al desarrollo tecnológico, proyectos de código abierto, aprendizaje práctico y soluciones digitales.",
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000",
  locale: "es_MX",
  language: "es",

  // Canales oficiales (PROHIBIDO usar WhatsApp en cualquier parte del sitio)
  email: "forjadigital563@gmail.com",
  links: {
    instagram: "https://www.instagram.com/forj_adigital",
    tiktok: "https://www.tiktok.com/@forja.digital3",
    github: "https://github.com/Emi061206",
  },

  // Recursos oficiales de marca (derivados fielmente del archivo original)
  brand: {
    originalLogo: "/logo/forja-digital-original.jpeg",
    logoWebp: "/logo/forja-digital.webp",
    isotipoWebp: "/logo/forja-isotipo.webp",
    favicon: "/logo/favicon.png",
    primaryColor: "#39FF14",
    backgroundPrimary: "#050505",
    backgroundSecondary: "#0B0B0B",
    surfaceColor: "#181818",
    textPrimary: "#FFFFFF",
    textSecondary: "#A1A1AA",
  },

  // Estructura oficial de navegación principal
  navItems: [
    { label: "Inicio", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: "Eventos", href: "/eventos" },
    { label: "Equipo", href: "/equipo" },
    { label: "Proyectos", href: "/proyectos" },
    { label: "Contacto", href: "/contacto" },
  ] satisfies NavItem[],
} as const;

export type SiteConfig = typeof siteConfig;
