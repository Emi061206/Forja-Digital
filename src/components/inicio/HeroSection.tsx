import Image from "next/image";
import { ArrowRight, BookOpen, Code2, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

/**
 * Sección 1 (Hero): Presentación principal de Forja Digital.
 * Integra el logotipo oficial sin deformarlo dentro de un panel inspirado en
 * terminales y circuitos electrónicos coherentes con su identidad gráfica.
 */
export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-forja-border bg-circuit-grid py-16 sm:py-24 lg:py-28">
      {/* Iluminación ambiental discreta sin exceso de glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(57,255,20,0.08)_0%,transparent_70%)]"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Columna de propuesta de valor */}
          <div className="animate-fade-up space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-forja-neon/30 bg-forja-obsidian/90 px-3.5 py-1.5 font-mono text-xs text-forja-neon">
              <span className="h-2 w-2 rounded-full bg-forja-neon" aria-hidden="true" />
              <span>desarrollo web · open source · aprendizaje práctico</span>
            </div>

            <h1 className="text-3xl font-bold leading-tight tracking-tight text-forja-white sm:text-5xl lg:text-[3.25rem]">
              {siteConfig.tagline}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-forja-muted sm:text-lg">
              {siteConfig.description}
            </p>

            {/* 3 CTAs requeridos */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <ButtonLink href="/proyectos" variant="primary" size="lg">
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>Explorar proyectos</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>

              <ButtonLink href="/blog" variant="secondary" size="lg">
                <BookOpen className="h-4 w-4 text-forja-neon" aria-hidden="true" />
                <span>Leer el blog</span>
              </ButtonLink>

              <ButtonLink href="/contacto" variant="outline" size="lg">
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Contactarnos</span>
              </ButtonLink>
            </div>
          </div>

          {/* Columna visual: Ventana técnica con logotipo oficial y manifiesto en código */}
          <div className="animate-fade-up lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-forja-border bg-forja-obsidian shadow-2xl">
              {/* Barra superior tipo terminal */}
              <div className="flex items-center justify-between border-b border-forja-border bg-forja-surface/70 px-4 py-3">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-forja-neon/80" />
                </div>
                <span className="font-mono text-xs text-forja-muted">
                  forja-digital.config.ts
                </span>
              </div>

              <div className="space-y-6 p-6 sm:p-8">
                {/* Logotipo oficial completo respetando proporciones originales (1005x772) */}
                <div className="flex justify-center rounded-xl border border-forja-border/80 bg-[#070809] p-6">
                  <Image
                    src={siteConfig.brand.logoWebp}
                    alt={`Logotipo oficial de ${siteConfig.name}`}
                    width={1005}
                    height={772}
                    priority
                    className="h-36 w-auto object-contain sm:h-44"
                  />
                </div>

                {/* Bloque de código representativo de nuestra identidad */}
                <div className="rounded-xl border border-forja-border/80 bg-forja-black p-4 font-mono text-xs leading-relaxed">
                  <p className="text-forja-muted">
                    <span className="text-forja-neon">const</span> enfoque = {"{"}
                  </p>
                  <p className="pl-4 text-zinc-300">
                    aprendizaje: <span className="text-forja-neon">&quot;construyendo proyectos reales&quot;</span>,
                  </p>
                  <p className="pl-4 text-zinc-300">
                    cultura: <span className="text-forja-neon">&quot;código abierto y transparente&quot;</span>,
                  </p>
                  <p className="pl-4 text-zinc-300">
                    comunidad: <span className="text-forja-neon">&quot;estudiantes, negocios y devs&quot;</span>,
                  </p>
                  <p className="text-forja-muted">{"};"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
