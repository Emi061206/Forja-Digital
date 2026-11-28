import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import type { ForjaEventSummary } from "@/types/content";
import { formatDateEs } from "@/lib/utils/format";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

interface EventCardProps {
  event: ForjaEventSummary;
}

/**
 * Tarjeta reutilizable de evento tecnológico (próximo o pasado).
 */
export function EventCard({ event }: EventCardProps) {
  return (
    <Card interactive className="group flex h-full flex-col overflow-hidden p-0">
      <Link
        href={`/eventos/${event.slug}`}
        className="relative block aspect-[16/9] w-full overflow-hidden border-b border-forja-border bg-forja-black"
        aria-label={`Ver detalles de ${event.name}`}
      >
        {event.image ? (
          <Image
            src={event.image}
            alt={`Imagen representativa de ${event.name}`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-circuit-grid font-mono text-xs text-forja-muted">
            {"// forja-digital :: evento"}
          </div>
        )}

        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <Badge variant={event.isUpcoming ? "neon" : "muted"}>
            {event.isUpcoming ? "Próximo" : "Pasado"}
          </Badge>
          <Badge variant="default">{event.status}</Badge>
        </div>

        {event.isDemo && (
          <span className="absolute top-3 right-3 rounded-md border border-amber-500/40 bg-forja-black/90 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-300">
            Demo
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="info">{event.eventType}</Badge>
          </div>

          <h3 className="text-lg font-bold leading-snug tracking-tight text-forja-white transition-colors group-hover:text-forja-neon sm:text-xl">
            <Link href={`/eventos/${event.slug}`}>{event.name}</Link>
          </h3>

          <div className="space-y-1.5 font-mono text-xs text-forja-muted">
            <p className="flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5 shrink-0 text-forja-neon" aria-hidden="true" />
              <time dateTime={event.date}>{formatDateEs(event.date)}</time>
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-forja-neon" aria-hidden="true" />
              <span className="line-clamp-1">{event.location}</span>
            </p>
          </div>

          <p className="line-clamp-3 pt-1 text-sm leading-relaxed text-forja-muted">
            {event.summary}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-end border-t border-forja-border/70 pt-4">
          <Link
            href={`/eventos/${event.slug}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-forja-neon transition-transform group-hover:translate-x-0.5"
          >
            <span>{event.isUpcoming ? "Ver detalles" : "Leer experiencia"}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Card>
  );
}
