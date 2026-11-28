import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CMS Administrativo | Forja Digital",
  robots: {
    index: false,
    follow: false,
  },
};

/**
 * Layout exclusivo y aislado para `/keystatic` (activo en `npm run dev`).
 * No importa `globals.css` de Tailwind ni el `Navbar` público para evitar
 * colisiones visuales con los controles internos de `@keystar/ui`.
 */
export default function KeystaticLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
