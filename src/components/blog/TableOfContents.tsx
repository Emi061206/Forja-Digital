import { ListTree } from "lucide-react";
import type { TocHeading } from "@/types/content";
import { cn } from "@/lib/utils/cn";

interface TableOfContentsProps {
  headings: TocHeading[];
}

/**
 * Tabla de contenidos generada automáticamente cuando el artículo tiene
 * al menos 2 encabezados (`h2` / `h3`).
 */
export function TableOfContents({ headings }: TableOfContentsProps) {
  if (headings.length < 2) return null;

  return (
    <nav
      aria-label="Tabla de contenidos del artículo"
      className="rounded-xl border border-forja-border bg-forja-obsidian/95 p-5"
    >
      <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-forja-white uppercase">
        <ListTree className="h-4 w-4 text-forja-neon" aria-hidden="true" />
        <span>Contenido</span>
      </div>

      <ul className="space-y-2 text-sm">
        {headings.map((heading) => (
          <li
            key={heading.id}
            className={cn(heading.level === 3 && "pl-3.5 border-l border-forja-border")}
          >
            <a
              href={`#${heading.id}`}
              className="block leading-snug text-forja-muted transition-colors hover:text-forja-neon"
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
