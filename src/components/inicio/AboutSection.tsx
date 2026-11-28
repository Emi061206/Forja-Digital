import { Compass, Cpu, GraduationCap, Layers } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

const pillars = [
  {
    icon: Cpu,
    title: "Qué es Forja Digital",
    description:
      "Una microempresa e iniciativa tecnológica enfocada en el desarrollo web moderno, software abierto y soluciones digitales accesibles para negocios y estudiantes.",
  },
  {
    icon: Layers,
    title: "Qué hacemos",
    description:
      "Desarrollamos sitios y herramientas web, publicamos artículos técnicos y tutoriales en español, participamos en eventos y documentamos cada proyecto.",
  },
  {
    icon: Compass,
    title: "Nuestra filosofía",
    description:
      "Creemos en la transparencia técnica: compartir tanto los resultados como el proceso real de diseño, código y resolución de problemas sin exageraciones comerciales.",
  },
  {
    icon: GraduationCap,
    title: "Aprender construyendo",
    description:
      "La mejor forma de dominar la ingeniería de software es transformar ideas en aplicaciones reales, funcionales, mantenibles y abiertas a la comunidad.",
  },
];

/**
 * Sección 2: Acerca de Forja Digital.
 */
export function AboutSection() {
  return (
    <section className="py-16 sm:py-20">
      <Container className="space-y-10">
        <SectionHeader
          eyebrow="nuestra identidad"
          title="Tecnología clara, práctica y con propósito"
          description="Construimos nuestra presencia digital combinando rigor técnico, aprendizaje continuo y vocación abierta."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <Card key={pillar.title} className="space-y-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-forja-neon/30 bg-forja-neon/10 text-forja-neon">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold tracking-tight text-forja-white">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-forja-muted">
                  {pillar.description}
                </p>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
