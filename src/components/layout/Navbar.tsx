"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils/cn";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { InstagramIcon } from "@/components/ui/BrandIcons";

/**
 * Determina si un enlace del menú corresponde a la ruta activa actual.
 * Para "/" exige coincidencia exacta; para secciones internas acepta subrutas (ej. /blog/mi-post).
 */
function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Cerrar el menú móvil automáticamente cuando cambia la ruta
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Permitir cerrar el menú móvil con la tecla Escape (accesibilidad por teclado)
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-forja-border/80 bg-forja-black/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        {/* Identidad oficial: Isotipo original sin deformar + nombre de marca */}
        <Link
          href="/"
          className="group inline-flex items-center gap-3 rounded-md py-1"
          aria-label={`${siteConfig.name} — Ir al inicio`}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-md border border-forja-border bg-forja-black transition-colors group-hover:border-forja-neon/50">
            <Image
              src={siteConfig.brand.isotipoWebp}
              alt={`Logotipo de ${siteConfig.name}`}
              width={512}
              height={512}
              priority
              className="h-8 w-8 object-contain"
            />
          </span>
          <span className="text-base font-bold tracking-tight text-forja-white sm:text-lg">
            Forja{" "}
            <span className="font-mono text-sm font-semibold text-forja-neon sm:text-base">
              Digital
            </span>
          </span>
        </Link>

        {/* Navegación principal (Desktop) */}
        <nav aria-label="Navegación principal" className="hidden md:flex md:items-center md:gap-1">
          {siteConfig.navItems.map((item) => {
            const isActive = isRouteActive(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative rounded-md px-3 py-2 text-sm font-medium transition-colors duration-150",
                  isActive
                    ? "text-forja-neon"
                    : "text-forja-muted hover:bg-white/5 hover:text-forja-white"
                )}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-forja-neon"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* CTA principal de contacto -> Instagram oficial */}
        <div className="hidden md:flex md:items-center">
          <ButtonLink
            href={siteConfig.links.instagram}
            external
            variant="primary"
            size="sm"
            aria-label="Contactar a Forja Digital por Instagram (abre en nueva pestaña)"
          >
            <InstagramIcon className="h-4 w-4" />
            <span>Contactar</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </ButtonLink>
        </div>

        {/* Botón de menú móvil */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMobileMenuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-forja-border bg-forja-obsidian text-forja-white transition-colors hover:border-forja-neon/50 md:hidden"
        >
          {isMobileMenuOpen ? (
            <X className="h-5 w-5 text-forja-neon" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </Container>

      {/* Panel desplegable móvil */}
      {isMobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navegación móvil"
          className="border-t border-forja-border bg-forja-obsidian md:hidden"
        >
          <Container className="flex flex-col gap-1 py-4">
            {siteConfig.navItems.map((item) => {
              const isActive = isRouteActive(pathname, item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "border border-forja-neon/30 bg-forja-neon/10 text-forja-neon"
                      : "text-forja-muted hover:bg-forja-surface hover:text-forja-white"
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="font-mono text-[11px] text-forja-neon" aria-hidden="true">
                      activo
                    </span>
                  )}
                </Link>
              );
            })}

            <div className="mt-3 border-t border-forja-border pt-3">
              <ButtonLink
                href={siteConfig.links.instagram}
                external
                variant="primary"
                size="md"
                className="w-full"
                aria-label="Contactar a Forja Digital por Instagram (abre en nueva pestaña)"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>Contactar en Instagram</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Container>
        </nav>
      )}
    </header>
  );
}
