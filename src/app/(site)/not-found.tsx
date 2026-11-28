import { ArrowLeft, Compass } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";

/**
 * Página 404 integrada dentro del layout oficial `(site)` de Forja Digital.
 */
export default function SiteNotFound() {
  return (
    <section className="flex min-h-[calc(100dvh-8rem)] items-center justify-center bg-circuit-grid py-16">
      <Container size="narrow">
        <Card className="mx-auto max-w-lg space-y-5 p-8 text-center sm:p-10">
          <p className="font-mono text-xs font-medium tracking-wider text-forja-neon uppercase">
            {"// error 404 :: ruta no encontrada"}
          </p>

          <h1 className="text-2xl font-bold tracking-tight text-forja-white sm:text-3xl">
            Esta página no existe en Forja Digital
          </h1>

          <p className="text-sm leading-relaxed text-forja-muted sm:text-base">
            Es posible que la dirección haya cambiado o que un contenido de
            demostración haya sido reemplazado.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <ButtonLink href="/" variant="primary" size="md">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Volver al inicio</span>
            </ButtonLink>

            <ButtonLink href="/blog" variant="secondary" size="md">
              <Compass className="h-4 w-4 text-forja-neon" aria-hidden="true" />
              <span>Explorar el blog</span>
            </ButtonLink>
          </div>
        </Card>
      </Container>
    </section>
  );
}
