import type { Metadata } from "next";
import { CalendarClock } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getSplitEvents } from "@/lib/content";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { EventCard } from "@/components/eventos/EventCard";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Eventos y actividades",
  description:
    "Participación de Forja Digital en talleres, charlas, encuentros estudiantiles y eventos tecnológicos.",
  alternates: {
    canonical: `${siteConfig.url}/eventos`,
  },
  openGraph: {
    title: `Eventos y actividades | ${siteConfig.name}`,
    description:
      "Agenda de actividades tecnológicas y bitácora de eventos de Forja Digital.",
    url: `${siteConfig.url}/eventos`,
    type: "website",
  },
};

export default async function EventosPage() {
  const { upcoming, past } = await getSplitEvents();
  const hasAnyEvents = upcoming.length > 0 || past.length > 0;

  return (
    <section className="py-12 sm:py-16">
      <Container className="space-y-14">
        <div>
          <Breadcrumbs items={[{ label: "Eventos" }]} />

          <header className="max-w-3xl space-y-3">
            <p className="font-mono text-xs font-medium tracking-wider text-forja-neon uppercase">
              <span className="text-forja-muted" aria-hidden="true">
                {"// "}
              </span>
              comunidad y aprendizaje
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-forja-white sm:text-4xl">
              Eventos y actividades
            </h1>
            <p className="text-base leading-relaxed text-forja-muted sm:text-lg">
              Espacio para compartir nuestras participaciones en talleres, charlas y
              encuentros tecnológicos.
            </p>
          </header>
        </div>

        {!hasAnyEvents ? (
          <Card className="border-forja-neon/25 p-8 sm:p-10">
            <div className="flex items-start gap-4">
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-forja-neon/30 bg-forja-neon/10 text-forja-neon">
                <CalendarClock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h2 className="text-xl font-bold tracking-tight text-forja-white">
                  Sin eventos organizados por Forja Digital por el momento
                </h2>
                <p className="text-sm leading-relaxed text-forja-muted sm:text-base">
                  De momento no asistiré a eventos hasta que me haya recuperado :)
                </p>
              </div>
            </div>
          </Card>
        ) : (
          <>
            {/* Sección 1: Próximos eventos */}
            <div className="space-y-8">
              <SectionHeader
                eyebrow="agenda activa"
                title="Próximos eventos"
                description="Actividades programadas ordenadas desde la fecha más cercana."
              />

              {upcoming.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {upcoming.map((event) => (
                    <EventCard key={event.slug} event={event} />
                  ))}
                </div>
              ) : (
                <Card className="flex items-start gap-3.5">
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
                </Card>
              )}
            </div>

            {past.length > 0 && (
              <>
                <div className="circuit-divider" role="separator" />

                {/* Sección 2: Eventos pasados */}
                <div className="space-y-8">
                  <SectionHeader
                    eyebrow="memoria técnica"
                    title="Eventos pasados y aprendizajes"
                    description="Registro cronológico desde la actividad más reciente."
                  />

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {past.map((event) => (
                      <EventCard key={event.slug} event={event} />
                    ))}
                  </div>
                </div>
              </>
            )}
          </>
        )}
      </Container>
    </section>
  );
}
