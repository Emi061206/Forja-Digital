import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { InstagramIcon, TikTokIcon } from "@/components/ui/BrandIcons";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-forja-border bg-forja-obsidian text-forja-muted">
      <Container className="py-12 sm:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Columna 1: Identidad oficial y descripción breve */}
          <div className="space-y-4 md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3.5 rounded-md"
              aria-label={`${siteConfig.name} — Inicio`}
            >
              <div className="overflow-hidden rounded-lg border border-forja-border bg-forja-black p-1.5">
                <Image
                  src={siteConfig.brand.logoWebp}
                  alt={`Logotipo oficial de ${siteConfig.name}`}
                  width={1005}
                  height={772}
                  className="h-12 w-auto object-contain"
                />
              </div>
              <div>
                <span className="block text-base font-bold text-forja-white">
                  {siteConfig.name}
                </span>
                <span className="font-mono text-xs text-forja-neon">
                  {"// código · aprendizaje · comunidad"}
                </span>
              </div>
            </Link>

            <p className="max-w-md text-sm leading-relaxed text-forja-muted">
              {siteConfig.description}
            </p>
          </div>

          {/* Columna 2: Secciones del sitio */}
          <div className="space-y-3 md:col-span-3">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-forja-white uppercase">
              Navegación
            </h2>
            <ul className="space-y-2 text-sm">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center transition-colors hover:text-forja-neon"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3: Canales oficiales (sin WhatsApp, sin exponer correo plano) */}
          <div className="space-y-3 md:col-span-4">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-forja-white uppercase">
              Canales oficiales
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={siteConfig.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-forja-neon"
                >
                  <InstagramIcon className="h-4 w-4 text-forja-neon" />
                  <span>Instagram (Contacto principal)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-forja-neon"
                >
                  <TikTokIcon className="h-4 w-4 text-forja-muted" />
                  <span>TikTok (Contenido y difusión)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <Link
                  href="/contacto#canales-oficiales"
                  className="inline-flex items-center gap-2 transition-colors hover:text-forja-neon"
                >
                  <Mail className="h-4 w-4 text-forja-muted" aria-hidden="true" />
                  <span>Escribir por correo electrónico</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Franja legal e información Open Source */}
        <div className="mt-10 flex flex-col gap-2 border-t border-forja-border/70 pt-6 text-xs text-forja-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {siteConfig.name}. Todos los derechos reservados.
          </p>
          <p className="font-mono">
            Código abierto · Licencia MIT
          </p>
        </div>
      </Container>
    </footer>
  );
}
