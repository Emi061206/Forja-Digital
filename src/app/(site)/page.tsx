import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import {
  getAllTeamMembers,
  getFeaturedProjects,
  getLatestPosts,
  getNextUpcomingEvent,
} from "@/lib/content";
import { HeroSection } from "@/components/inicio/HeroSection";
import { AboutSection } from "@/components/inicio/AboutSection";
import { LatestPostsSection } from "@/components/inicio/LatestPostsSection";
import { NextEventSection } from "@/components/inicio/NextEventSection";
import { FeaturedProjectsSection } from "@/components/inicio/FeaturedProjectsSection";
import { TeamPreviewSection } from "@/components/inicio/TeamPreviewSection";
import { FinalCtaSection } from "@/components/inicio/FinalCtaSection";

export const metadata: Metadata = {
  alternates: {
    canonical: siteConfig.url,
  },
};

export default async function HomePage() {
  const [latestPosts, nextEvent, featuredProjects, teamMembers] = await Promise.all([
    getLatestPosts(3),
    getNextUpcomingEvent(),
    getFeaturedProjects(2),
    getAllTeamMembers(),
  ]);

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    logo: `${siteConfig.url}${siteConfig.brand.originalLogo}`,
    sameAs: [siteConfig.links.instagram, siteConfig.links.tiktok].filter(Boolean),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />

      {/* 1. Hero principal con identidad oficial */}
      <HeroSection />

      {/* 2. Acerca de Forja Digital */}
      <AboutSection />

      <div className="circuit-divider" role="separator" />

      {/* 3. Últimas tres publicaciones dinámicas */}
      <LatestPostsSection posts={latestPosts} />

      <div className="circuit-divider" role="separator" />

      {/* 4. Próximo evento automático (o estado alternativo si no hay futuros) */}
      <NextEventSection event={nextEvent} />

      <div className="circuit-divider" role="separator" />

      {/* 5. Proyectos Open Source destacados */}
      <FeaturedProjectsSection projects={featuredProjects} />

      <div className="circuit-divider" role="separator" />

      {/* 6. Vista resumida del equipo */}
      <TeamPreviewSection members={teamMembers} />

      {/* 7. Llamado a la acción final */}
      <FinalCtaSection />
    </>
  );
}
