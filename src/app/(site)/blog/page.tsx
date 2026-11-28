import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getAllPosts } from "@/lib/content";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Blog técnico y tutoriales",
  description:
    "Artículos técnicos, guías prácticas de programación, desarrollo web, proyectos open source y aprendizajes documentados por Forja Digital.",
  alternates: {
    canonical: `${siteConfig.url}/blog`,
  },
  openGraph: {
    title: `Blog técnico y tutoriales | ${siteConfig.name}`,
    description:
      "Artículos técnicos, tutoriales de código y documentación de nuestro aprendizaje en Forja Digital.",
    url: `${siteConfig.url}/blog`,
    type: "website",
  },
};

export default async function BlogIndexPage() {
  const posts = await getAllPosts();

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <Breadcrumbs items={[{ label: "Blog" }]} />

        <header className="mb-10 max-w-3xl space-y-3">
          <p className="font-mono text-xs font-medium tracking-wider text-forja-neon uppercase">
            <span className="text-forja-muted" aria-hidden="true">
              {"// "}
            </span>
            conocimiento abierto
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-forja-white sm:text-4xl">
            Blog y tutoriales técnicos
          </h1>
          <p className="text-base leading-relaxed text-forja-muted sm:text-lg">
            Documentamos lo que aprendemos construyendo software real: guías de React,
            TypeScript, arquitectura web, herramientas y cultura Open Source.
          </p>
        </header>

        <BlogExplorer posts={posts} />
      </Container>
    </section>
  );
}
