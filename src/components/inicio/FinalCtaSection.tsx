import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { InstagramIcon } from "@/components/ui/BrandIcons";

const collaborationTopics = [
  "Colaborar en proyectos abiertos",
  "Conocer nuestro portafolio técnico",
  "Proponer ideas o talleres estudiantiles",
  "Solicitar soluciones digitales",
];

/**
 * Sección 7: Llamado a la acción final de la página de inicio.
 */
export function FinalCtaSection() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-2xl border border-forja-neon/30 bg-forja-obsidian p-8 sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(57,255,20,0.12)_0%,transparent_70%)]"
          />

          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-forja-neon uppercase">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>conectemos</span>
              </p>

              <h2 className="text-2xl font-bold tracking-tight text-forja-white sm:text-3xl">
                ¿Tienes una idea, proyecto o iniciativa tecnológica en mente?
              </h2>

              <p className="max-w-2xl text-sm leading-relaxed text-forja-muted sm:text-base">
                En {siteConfig.name} nos entusiasma conectar con estudiantes,
                desarrolladores y negocios que buscan construir herramientas útiles y
                aprender en comunidad.
              </p>

              <ul className="grid grid-cols-1 gap-2 pt-2 font-mono text-xs text-zinc-300 sm:grid-cols-2">
                {collaborationTopics.map((topic) => (
                  <li key={topic} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-forja-neon" aria-hidden="true" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
              <ButtonLink
                href={siteConfig.links.instagram}
                external
                variant="primary"
                size="lg"
                className="w-full"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>Escribir en Instagram</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>

              <ButtonLink
                href="/contacto"
                variant="secondary"
                size="lg"
                className="w-full"
              >
                <span>Ir a formulario y canales</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
