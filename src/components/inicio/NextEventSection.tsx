import { ArrowRight, Calendar, CalendarClock, MapPin } from "lucide-react";
import type { ForjaEventSummary } from "@/types/content";
import { formatDateEs } from "@/lib/utils/format";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface NextEventSectionProps {
  event: ForjaEventSummary | null;
}

/**
 * Sección 4: Muestra automáticamente el siguiente evento cuya fecha sea futura.
 * Si no hay eventos próximos, renderiza una tarjeta alternativa honesta.
 */
export function NextEventSection({ event }: NextEventSectionProps) {
  return (
    <section className="py-16 sm:py-20">
      <Container className="space-y-8">
        <SectionHeader
          eyebrow="comunidad en movimiento"
          title="Próximo evento"
          action={
            <ButtonLink href="/eventos" variant="ghost" size="sm">
              <span>Ver agenda completa</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          }
        />

        {event ? (
          <Card className="border-forja-neon/30 bg-gradient-to-br from-forja-obsidian via-forja-obsidian to-forja-surface/60 p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="neon">{event.eventType}</Badge>
                  <Badge variant="default">{event.status}</Badge>
                  {event.isDemo && <Badge variant="warning">Demo</Badge>}
                </div>

                <h3 className="text-xl font-bold tracking-tight text-forja-white sm:text-2xl">
                  {event.name}
                </h3>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-forja-muted">
                  <span className="inline-flex items-center gap-2 text-forja-white">
                    <Calendar className="h-4 w-4 text-forja-neon" aria-hidden="true" />
                    <time dateTime={event.date}>{formatDateEs(event.date)}</time>
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-forja-neon" aria-hidden="true" />
                    <span>{event.location}</span>
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {event.summary}
                </p>
              </div>

              <div className="shrink-0">
                <ButtonLink href={`/eventos/${event.slug}`} variant="primary" size="md">
                  <span>Ver detalles del evento</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </Card>
        ) : (
          <Card className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <CalendarClock
                className="mt-0.5 h-5 w-5 shrink-0 text-forja-neon"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-base font-semibold text-forja-white">
                  Sin eventos por el momento
                </h3>
                <p className="mt-1 text-sm text-forja-muted">
                  De momento no asistiré a eventos hasta que me haya recuperado :)
                </p>
              </div>
            </div>

            <ButtonLink href="/eventos" variant="secondary" size="sm">
              <span>Ver sección de eventos</span>
            </ButtonLink>
          </Card>
        )}
      </Container>
    </section>
  );
}
