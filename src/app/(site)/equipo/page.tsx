import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getAllTeamMembers } from "@/lib/content";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { MemberCard } from "@/components/equipo/MemberCard";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Equipo",
  description:
    "Conoce a las personas detrás de Forja Digital: roles, especialidades tecnológicas y enfoque en el aprendizaje práctico construyendo proyectos reales.",
  alternates: {
    canonical: `${siteConfig.url}/equipo`,
  },
  openGraph: {
    title: `Equipo | ${siteConfig.name}`,
    description:
      "Integrantes, roles y especialidades técnicas de Forja Digital.",
    url: `${siteConfig.url}/equipo`,
    type: "website",
  },
};

export default async function EquipoPage() {
  const members = await getAllTeamMembers();

  return (
    <section className="py-12 sm:py-16">
      <Container className="space-y-14">
        <div>
          <Breadcrumbs items={[{ label: "Equipo" }]} />

          <header className="max-w-3xl space-y-3">
            <p className="font-mono text-xs font-medium tracking-wider text-forja-neon uppercase">
              <span className="text-forja-muted" aria-hidden="true">
                {"// "}
              </span>
              quiénes construimos forja digital
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-forja-white sm:text-4xl">
              Nuestro equipo
            </h1>
            <p className="text-base leading-relaxed text-forja-muted sm:text-lg">
              Somos constructores y estudiantes de tecnología enfocados en crear
              software funcional, compartir lo que aprendemos con transparencia y
              colaborar en proyectos abiertos.
            </p>
          </header>
        </div>

        {/* Cuadrícula dinámica alimentada desde content/equipo/ */}
        {members.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {members.map((member) => (
              <MemberCard key={member.slug} member={member} />
            ))}
          </div>
        ) : (
          <Card>
            <p className="text-sm text-forja-muted">
              Aún no se han publicado perfiles en el directorio del equipo.
            </p>
          </Card>
        )}

        {/* Invitación discreta a colaborar */}
        <Card className="flex flex-col items-start justify-between gap-6 border-forja-neon/25 bg-forja-obsidian sm:flex-row sm:items-center">
          <div className="max-w-xl space-y-1.5">
            <h2 className="text-lg font-bold text-forja-white sm:text-xl">
              ¿Te interesa colaborar o aprender construyendo con nosotros?
            </h2>
            <p className="text-sm leading-relaxed text-forja-muted">
              Estamos abiertos a estudiantes, desarrolladores e iniciativas académicas o
              tecnológicas que quieran proponer ideas y construir proyectos reales.
            </p>
          </div>

          <ButtonLink href="/contacto?motivo=Colaboraciones" variant="outline" size="md">
            <span>Proponer colaboración</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </Card>
      </Container>
    </section>
  );
}
