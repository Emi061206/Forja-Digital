import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
  className?: string;
}

/**
 * Encabezado reutilizable de sección con detalle monoespaciado inspirado en código.
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  action,
  className,
}: SectionHeaderProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        !isCentered && action && " sm:flex-row sm:items-end sm:justify-between",
        isCentered && "mx-auto max-w-2xl items-center text-center",
        className
      )}
    >
      <div className={cn("space-y-2.5", !isCentered && "max-w-2xl")}>
        {eyebrow && (
          <p className="font-mono text-xs font-medium tracking-wider text-forja-neon uppercase">
            <span className="text-forja-muted" aria-hidden="true">
              {"// "}
            </span>
            {eyebrow}
          </p>
        )}
        <h2 className="text-2xl font-bold tracking-tight text-forja-white sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="text-sm leading-relaxed text-forja-muted sm:text-base">
            {description}
          </p>
        )}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
