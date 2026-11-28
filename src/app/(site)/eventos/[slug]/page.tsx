import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  FolderGit2,
  MapPin,
  Users,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { getAllEvents, getEventBySlug } from "@/lib/content";
import { formatDateEs } from "@/lib/utils/format";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { MdxContent } from "@/components/blog/MdxContent";
import { EventGallery } from "@/components/eventos/EventGallery";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";

interface EventDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const events = await getAllEvents();
  if (events.length === 0) {
    return [{ slug: "_sin-eventos" }];
  }
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: EventDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);

  if (!event) {
    return {
      title: "Evento no encontrado",
    };
  }

  const canonicalUrl = `${siteConfig.url}/eventos/${event.slug}`;
  const ogImage = event.image || siteConfig.brand.originalLogo;

  return {
    title: event.name,
    description: event.summary,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      title: `${event.name} | ${siteConfig.name}`,
      description: event.summary,
      url: canonicalUrl,
      images: [
        {
          url: ogImage,
          alt: event.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${event.name} | ${siteConfig.name}`,
      description: event.summary,
      images: [ogImage],
    },
  };
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { slug } = await params;

  if (slug === "_sin-eventos") {
    return (
      <section className="py-16">
        <Container size="narrow">
          <Card className="space-y-4 p-8 text-center">
            <h1 className="text-2xl font-bold text-forja-white">
              Sin eventos por el momento
            </h1>
            <p className="text-sm text-forja-muted">
              De momento no asistiré a eventos hasta que me haya recuperado :)
            </p>
            <div>
              <ButtonLink href="/eventos" variant="secondary" size="sm">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Volver a eventos</span>
              </ButtonLink>
            </div>
          </Card>
        </Container>
      </section>
    );
  }

  const event = await getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  const eventJsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.name,
    description: event.summary,
    startDate: event.date,
    location: {
      "@type": "Place",
      name: event.location,
    },
    organizer: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <article className="py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
      />

      <Container>
        <Breadcrumbs
          items={[
            { label: "Eventos", href: "/eventos" },
            { label: event.name },
          ]}
        />

        <header className="max-w-3xl space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={event.isUpcoming ? "neon" : "muted"}>
              {event.isUpcoming ? "Próximo evento" : "Evento pasado"}
            </Badge>
            <Badge variant="info">{event.eventType}</Badge>
            <Badge variant="default">{event.status}</Badge>
            {event.isDemo && <Badge variant="warning">Contenido de demostración</Badge>}
          </div>

          <h1 className="text-3xl font-bold leading-tight tracking-tight text-forja-white sm:text-4xl">
            {event.name}
          </h1>

          <p className="text-base leading-relaxed text-forja-muted sm:text-lg">
            {event.summary}
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-forja-border py-3.5 font-mono text-xs text-forja-muted">
            <span className="inline-flex items-center gap-2 text-forja-white">
              <Calendar className="h-4 w-4 text-forja-neon" aria-hidden="true" />
              <time dateTime={event.date}>{formatDateEs(event.date)}</time>
            </span>

            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-forja-neon" aria-hidden="true" />
              <span>{event.location}</span>
            </span>
          </div>
        </header>

        {event.image && (
          <div className="relative mt-8 aspect-[16/9] max-w-4xl overflow-hidden rounded-xl border border-forja-border bg-forja-obsidian">
            <Image
              src={event.image}
              alt={`Imagen principal de ${event.name}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>
        )}

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Columna principal: Descripción, experiencia, aprendizajes y galería */}
          <div className="space-y-10 lg:col-span-8">
            <MdxContent source={event.content} />

            {event.learnings.length > 0 && (
              <Card className="space-y-4">
                <h2 className="text-xl font-bold tracking-tight text-forja-white">
                  {event.isUpcoming ? "Objetivos y temas clave" : "Qué aprendimos"}
                </h2>
                <ul className="space-y-2.5 text-sm leading-relaxed text-zinc-300">
                  {event.learnings.map((learning, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-forja-neon"
                        aria-hidden="true"
                      />
                      <span>{learning}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            <EventGallery items={event.gallery} />

            <div className="pt-4">
              <ButtonLink href="/eventos" variant="secondary" size="sm">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Volver a todos los eventos</span>
              </ButtonLink>
            </div>
          </div>

          {/* Barra lateral: Participantes, Proyectos relacionados y Enlaces externos */}
          <aside className="space-y-6 lg:col-span-4">
            {event.participants.length > 0 && (
              <Card className="space-y-3">
                <h2 className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-forja-white uppercase">
                  <Users className="h-4 w-4 text-forja-neon" aria-hidden="true" />
                  Participantes
                </h2>
                <ul className="space-y-1.5 text-sm text-forja-muted">
                  {event.participants.map((participant) => (
                    <li key={participant} className="text-forja-white">
                      {participant}
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            {event.relatedProjects.length > 0 && (
              <Card className="space-y-3">
                <h2 className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-forja-white uppercase">
                  <FolderGit2 className="h-4 w-4 text-forja-neon" aria-hidden="true" />
                  Proyectos relacionados
                </h2>
                <ul className="space-y-2.5">
                  {event.relatedProjects.map((project) => (
                    <li key={project.slug}>
                      <Link
                        href={`/proyectos#${project.slug}`}
                        className="group block rounded-lg border border-forja-border bg-forja-black p-3 transition-colors hover:border-forja-neon/45"
                      >
                        <span className="block text-sm font-semibold text-forja-white group-hover:text-forja-neon">
                          {project.name}
                        </span>
                        <span className="mt-1 inline-block font-mono text-[11px] text-forja-muted">
                          Estado: {project.status}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            {event.externalLinks.length > 0 && (
              <Card className="space-y-3">
                <h2 className="font-mono text-xs font-semibold tracking-wider text-forja-white uppercase">
                  Enlaces externos
                </h2>
                <ul className="space-y-2 text-sm">
                  {event.externalLinks.map((link) => (
                    <li key={link.url}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-forja-neon transition-opacity hover:opacity-80"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </Card>
            )}
          </aside>
        </div>
      </Container>
    </article>
  );
}
