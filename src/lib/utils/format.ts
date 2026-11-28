import GithubSlugger from "github-slugger";
import type { TocHeading } from "@/types/content";

/**
 * Parsea una fecha `YYYY-MM-DD` al mediodía UTC para evitar que zonas horarias
 * como América/Ciudad_de_México (-06:00) resten un día al formatear.
 */
export function parseIsoDateSafe(isoDate: string): Date {
  if (/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return new Date(`${isoDate}T12:00:00Z`);
  }
  return new Date(isoDate);
}

/**
 * Formatea una fecha en español claro (ej. "15 de febrero de 2027").
 */
export function formatDateEs(
  isoDate: string,
  style: "long" | "medium" = "long"
): string {
  const date = parseIsoDateSafe(isoDate);
  return new Intl.DateTimeFormat("es-MX", {
    day: "numeric",
    month: style === "long" ? "long" : "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/**
 * Determina si una fecha `YYYY-MM-DD` es hoy o futura respecto a la fecha actual local.
 */
export function isFutureOrTodayDate(isoDate: string, referenceDate = new Date()): boolean {
  const todayStr = new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(referenceDate);

  return isoDate >= todayStr;
}

/**
 * Calcula automáticamente el tiempo estimado de lectura en minutos (~200 palabras/min en español).
 * Devuelve al menos 1 minuto.
 */
export function calculateReadingTime(mdxContent: string): number {
  const cleanText = mdxContent
    .replace(/```[\s\S]*?```/g, " ") // Ignorar bloques grandes de código para no inflar artificialmente
    .replace(/`[^`]*`/g, " ")
    .replace(/[#>*_~\[\]()!-]/g, " ")
    .trim();

  if (!cleanText) return 1;

  const words = cleanText.split(/\s+/).filter(Boolean).length;
  const codeBlocks = (mdxContent.match(/```[\s\S]*?```/g) || []).length;

  // Sumamos ~20 segundos por bloque de código técnico para reflejar lectura real
  const minutes = words / 200 + codeBlocks * 0.35;
  return Math.max(1, Math.ceil(minutes));
}

/**
 * Extrae los encabezados H2 (`##`) y H3 (`###`) del MDX usando el mismo algoritmo
 * de slugs (`github-slugger`) que `rehype-slug` para que los enlaces de la Tabla
 * de Contenidos coincidan exactamente con los atributos `id` del HTML renderizado.
 */
export function extractHeadingsFromMdx(mdxContent: string): TocHeading[] {
  const slugger = new GithubSlugger();
  const headings: TocHeading[] = [];
  const lines = mdxContent.split(/\r?\n/);

  let insideCodeBlock = false;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (trimmed.startsWith("```")) {
      insideCodeBlock = !insideCodeBlock;
      continue;
    }
    if (insideCodeBlock) continue;

    const match = /^(#{2,3})\s+(.+)$/.exec(trimmed);
    if (!match) continue;

    const level = match[1].length as 2 | 3;
    const cleanText = match[2]
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_~]/g, "")
      .trim();

    if (!cleanText) continue;

    headings.push({
      id: slugger.slug(cleanText),
      text: cleanText,
      level,
    });
  }

  return headings;
}
