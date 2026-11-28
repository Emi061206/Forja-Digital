import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Desarrollo tecnológico y Open Source`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  icons: {
    icon: siteConfig.brand.favicon,
    shortcut: siteConfig.brand.favicon,
    apple: siteConfig.brand.favicon,
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Desarrollo tecnológico y Open Source`,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.brand.originalLogo,
        width: 1600,
        height: 1600,
        alt: `Logotipo oficial de ${siteConfig.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Desarrollo tecnológico y Open Source`,
    description: siteConfig.description,
    images: [siteConfig.brand.originalLogo],
  },
};

export const viewport: Viewport = {
  themeColor: siteConfig.brand.backgroundPrimary,
  colorScheme: "dark",
};

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={siteConfig.language} className="dark">
      <body className="flex min-h-dvh flex-col bg-forja-black text-forja-white antialiased">
        {/* Enlace de salto directo al contenido para accesibilidad con teclado */}
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-forja-neon focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:font-semibold focus:text-forja-black"
        >
          Saltar al contenido principal
        </a>

        <Navbar />

        <main id="contenido-principal" className="flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
