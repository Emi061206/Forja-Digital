import { ArrowRight } from "lucide-react";
import type { TeamMember } from "@/types/content";
import { MemberCard } from "@/components/equipo/MemberCard";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface TeamPreviewSectionProps {
  members: TeamMember[];
}

/**
 * Sección 6: Vista resumida de los integrantes actuales de Forja Digital.
 */
export function TeamPreviewSection({ members }: TeamPreviewSectionProps) {
  if (members.length === 0) return null;

  return (
    <section className="py-16 sm:py-20">
      <Container className="space-y-10">
        <SectionHeader
          eyebrow="personas reales"
          title="Equipo"
          description="Conoce a quienes desarrollan, documentan e impulsan las actividades de Forja Digital."
          action={
            <ButtonLink href="/equipo" variant="secondary" size="sm">
              <span>Conocer al equipo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          }
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {members.slice(0, 4).map((member) => (
            <MemberCard key={member.slug} member={member} compact />
          ))}
        </div>
      </Container>
    </section>
  );
}
