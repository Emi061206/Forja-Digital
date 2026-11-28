import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { TeamMember } from "@/types/content";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { GitHubIcon, InstagramIcon, TikTokIcon } from "@/components/ui/BrandIcons";

interface MemberCardProps {
  member: TeamMember;
  compact?: boolean;
}

/**
 * Tarjeta reutilizable de integrante de Forja Digital.
 * En modo `compact` muestra una vista resumida para la página de inicio;
 * en modo completo muestra especialidades, stack y enlaces adicionales en `/equipo`.
 */
export function MemberCard({ member, compact = false }: MemberCardProps) {
  const hasSocialLinks = Boolean(
    member.github ||
      member.instagram ||
      member.tiktok ||
      member.additionalLinks.length > 0
  );

  return (
    <Card className="flex h-full flex-col justify-between gap-6">
      <div className="space-y-4">
        {/* Cabecera: Fotografía, nombre y rol */}
        <div className="flex items-start gap-4">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-forja-border bg-forja-black sm:h-20 sm:w-20">
            {member.photo ? (
              <Image
                src={member.photo}
                alt={`Fotografía de ${member.name}`}
                fill
                sizes="80px"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center font-mono text-lg font-bold text-forja-neon">
                {member.name
                  .split(/\s+/)
                  .filter((word) => /^[A-Za-zÁÉÍÓÚÑáéíóúñ]/.test(word))
                  .slice(0, 2)
                  .map((word) => word[0])
                  .join("")
                  .toUpperCase()}
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-bold tracking-tight text-forja-white sm:text-xl">
                {member.name}
              </h3>
              {member.isDemo && <Badge variant="warning">Demo</Badge>}
            </div>
            <p className="font-mono text-xs font-medium text-forja-neon">
              {member.role}
            </p>
          </div>
        </div>

        {/* Biografía corta */}
        <p
          className={
            compact
              ? "line-clamp-3 text-sm leading-relaxed text-forja-muted"
              : "text-sm leading-relaxed text-zinc-300"
          }
        >
          {member.bio}
        </p>

        {/* Especialidades (solo en vista completa) */}
        {!compact && member.specialties.length > 0 && (
          <div className="space-y-2 pt-1">
            <span className="block font-mono text-xs text-forja-muted">
              Especialidades:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {member.specialties.map((specialty) => (
                <Badge key={specialty} variant="default">
                  {specialty}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Tecnologías */}
        {member.technologies.length > 0 && (
          <div className="space-y-2 pt-1">
            {!compact && (
              <span className="block font-mono text-xs text-forja-muted">
                Tecnologías:
              </span>
            )}
            <div className="flex flex-wrap gap-1.5">
              {(compact ? member.technologies.slice(0, 5) : member.technologies).map(
                (tech) => (
                  <Badge key={tech} variant="muted">
                    {tech}
                  </Badge>
                )
              )}
            </div>
          </div>
        )}
      </div>

      {/* Redes sociales y enlaces opcionales */}
      {hasSocialLinks && (
        <div className="flex flex-wrap items-center gap-2 border-t border-forja-border/70 pt-4">
          {member.github && (
            <a
              href={member.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub de ${member.name}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-forja-border bg-forja-black px-3 py-1.5 font-mono text-xs text-forja-muted transition-colors hover:border-forja-neon/50 hover:text-forja-white"
            >
              <GitHubIcon className="h-3.5 w-3.5 text-forja-neon" />
              <span>GitHub</span>
            </a>
          )}

          {member.instagram && (
            <a
              href={member.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram de ${member.name}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-forja-border bg-forja-black px-3 py-1.5 font-mono text-xs text-forja-muted transition-colors hover:border-forja-neon/50 hover:text-forja-white"
            >
              <InstagramIcon className="h-3.5 w-3.5 text-forja-neon" />
              <span>Instagram</span>
            </a>
          )}

          {member.tiktok && (
            <a
              href={member.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`TikTok de ${member.name}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-forja-border bg-forja-black px-3 py-1.5 font-mono text-xs text-forja-muted transition-colors hover:border-forja-neon/50 hover:text-forja-white"
            >
              <TikTokIcon className="h-3.5 w-3.5 text-forja-neon" />
              <span>TikTok</span>
            </a>
          )}

          {!compact &&
            member.additionalLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-forja-border bg-forja-black px-3 py-1.5 font-mono text-xs text-forja-muted transition-colors hover:border-forja-neon/50 hover:text-forja-white"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
        </div>
      )}
    </Card>
  );
}
