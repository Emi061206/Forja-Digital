import type { ProjectStatus } from "@/config/site";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";

const statusVariantMap: Record<ProjectStatus, BadgeVariant> = {
  Disponible: "neon",
  "En desarrollo": "info",
  Experimental: "warning",
  Archivado: "muted",
};

interface ProjectStatusBadgeProps {
  status: ProjectStatus;
}

export function ProjectStatusBadge({ status }: ProjectStatusBadgeProps) {
  return <Badge variant={statusVariantMap[status]}>{status}</Badge>;
}
