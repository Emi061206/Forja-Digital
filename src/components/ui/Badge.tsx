import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export type BadgeVariant = "default" | "neon" | "muted" | "warning" | "info";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "border-forja-border bg-forja-surface text-forja-white",
  neon: "border-forja-neon/35 bg-forja-neon/10 text-forja-neon",
  muted: "border-forja-border/80 bg-forja-obsidian text-forja-muted",
  warning: "border-amber-500/35 bg-amber-500/10 text-amber-300",
  info: "border-sky-500/35 bg-sky-500/10 text-sky-300",
};

/**
 * Etiqueta compacta para mostrar categorías, tecnologías o estados de proyectos.
 */
export function Badge({
  variant = "default",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono text-xs font-medium tracking-tight",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
