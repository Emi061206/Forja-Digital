import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
}

/**
 * Superficie oscura modular con bordes finos coherentes con la estética
 * de circuitos e interfaces técnicas de Forja Digital.
 */
export function Card({
  interactive = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-forja-border bg-forja-obsidian/95 p-6",
        interactive &&
          "transition-colors duration-200 hover:border-forja-neon/45 hover:bg-forja-surface/70",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
