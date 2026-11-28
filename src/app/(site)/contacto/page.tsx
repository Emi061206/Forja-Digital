import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ContactForm } from "@/components/contacto/ContactForm";
import { ProtectedEmailButton } from "@/components/contacto/ProtectedEmailButton";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { InstagramIcon, TikTokIcon } from "@/components/ui/BrandIcons";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Ponte en contacto con Forja Digital para servicios tecnológicos, colaboraciones en código abierto, participación en eventos o consultas generales.",
  alternates: {
    canonical: `${siteConfig.url}/contacto`,
  },
  openGraph: {
    title: `Contacto | ${siteConfig.name}`,
    description:
      "Canales oficiales de contacto y colaboración con Forja Digital.",
    url: `${siteConfig.url}/contacto`,
    type: "website",
  },
};

export default function ContactoPage() {
  const [emailUser, emailDomain] = siteConfig.email.split("@");

  return (
    <section className="py-12 sm:py-16">
      <Container className="space-y-12">
        <div>
          <Breadcrumbs items={[{ label: "Contacto" }]} />

          <header className="max-w-3xl space-y-3">
            <p className="font-mono text-xs font-medium tracking-wider text-forja-neon uppercase">
              <span className="text-forja-muted" aria-hidden="true">
                {"// "}
              </span>
              canales directos
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-forja-white sm:text-4xl">
              Conversemos sobre tu idea o colaboración
            </h1>
            <p className="text-base leading-relaxed text-forja-muted sm:text-lg">
              Ya sea para desarrollar una solución digital, proponer un proyecto abierto,
              invitarnos a un evento estudiantil o resolver una duda técnica, estamos a un
              mensaje de distancia.
            </p>
          </header>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Columna izquierda: Canales oficiales (Instagram principal, TikTok, Correo protegido) */}
          <div id="canales-oficiales" className="space-y-5 lg:col-span-5">
            {/* Canal principal: Instagram */}
            <Card className="space-y-4 border-forja-neon/35">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2.5 text-forja-white">
                  <InstagramIcon className="h-5 w-5 text-forja-neon" />
                  <h2 className="text-base font-bold">Instagram</h2>
                </div>
                <Badge variant="neon">Canal principal</Badge>
              </div>

              <p className="text-sm leading-relaxed text-forja-muted">
                Es nuestra vía de comunicación más rápida para consultas directas,
                colaboraciones y seguimiento de lo que construimos día a día.
              </p>

              <ButtonLink
                href={siteConfig.links.instagram}
                external
                variant="primary"
                size="md"
                className="w-full"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>Enviar mensaje en @forj_adigital</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </Card>

            {/* TikTok: Contenido y difusión */}
            <Card className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2.5 text-forja-white">
                  <TikTokIcon className="h-5 w-5 text-forja-neon" />
                  <h2 className="text-base font-bold">TikTok</h2>
                </div>
                <Badge variant="muted">Contenido y difusión</Badge>
              </div>

              <p className="text-sm leading-relaxed text-forja-muted">
                Síguenos para ver cápsulas cortas sobre programación, avances de proyectos
                y aprendizajes prácticos.
              </p>

              <ButtonLink
                href={siteConfig.links.tiktok}
                external
                variant="secondary"
                size="sm"
              >
                <span>Ver perfil @forja.digital3</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </ButtonLink>
            </Card>

            {/* Correo electrónico protegido */}
            <Card id="correo-oficial" className="space-y-3">
              <h2 className="text-base font-bold text-forja-white">
                Correo electrónico oficial
              </h2>
              <p className="text-sm leading-relaxed text-forja-muted">
                Ideal para propuestas formales, invitaciones institucionales o envío de
                documentación detallada. Protegido contra recolectores automáticos de spam.
              </p>

              <ProtectedEmailButton userPart={emailUser} domainPart={emailDomain} />
            </Card>
          </div>

          {/* Columna derecha: Formulario validado */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
