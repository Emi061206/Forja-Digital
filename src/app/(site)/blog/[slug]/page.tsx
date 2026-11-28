import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, RefreshCw, User } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getAllPosts, getPostBySlug } from "@/lib/content";
import { formatDateEs } from "@/lib/utils/format";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { MdxContent } from "@/components/blog/MdxContent";
import { PostCard } from "@/components/blog/PostCard";
import { ShareButtons } from "@/components/blog/ShareButtons";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Artículo no encontrado",
    };
  }

  const metaTitle = post.seoTitle || post.title;
  const metaDescription = post.seoDescription || post.summary;
  const canonicalUrl = `${siteConfig.url}/blog/${post.slug}`;
  const ogImage = post.coverImage || siteConfig.brand.originalLogo;

  return {
    title: metaTitle,
    description: metaDescription,
    authors: [{ name: post.author }],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      title: metaTitle,
      description: metaDescription,
      url: canonicalUrl,
      publishedTime: post.date,
      modifiedTime: post.updatedAt || undefined,
      authors: [post.author],
      tags: post.tags,
      images: [
        {
          url: ogImage,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [ogImage],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const hasTableOfContents = post.headings.length >= 2;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    dateModified: post.updatedAt || post.date,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}${siteConfig.brand.originalLogo}`,
      },
    },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
  };

  return (
    <article className="py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <Container>
        <Breadcrumbs
          items={[
            { label: "Blog", href: "/blog" },
            { label: post.title },
          ]}
        />

        {/* Encabezado editorial */}
        <header className="max-w-3xl space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {post.categories.map((category) => (
              <Badge key={category} variant="neon">
                {category}
              </Badge>
            ))}
            {post.isDemo && (
              <Badge variant="warning">
                Contenido de demostración
              </Badge>
            )}
          </div>

          <h1 className="text-3xl font-bold leading-tight tracking-tight text-forja-white sm:text-4xl lg:text-[2.5rem]">
            {post.title}
          </h1>

          <p className="text-base leading-relaxed text-forja-muted sm:text-lg">
            {post.summary}
          </p>

          {/* Metadatos del artículo */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-forja-border py-3.5 font-mono text-xs text-forja-muted">
            <span className="inline-flex items-center gap-1.5 text-forja-white">
              <User className="h-3.5 w-3.5 text-forja-neon" aria-hidden="true" />
              {post.author}
            </span>

            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-forja-neon" aria-hidden="true" />
              <time dateTime={post.date}>{formatDateEs(post.date)}</time>
            </span>

            {post.updatedAt && (
              <span className="inline-flex items-center gap-1.5">
                <RefreshCw className="h-3.5 w-3.5 text-forja-neon" aria-hidden="true" />
                <span>Actualizado: {formatDateEs(post.updatedAt)}</span>
              </span>
            )}

            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-forja-neon" aria-hidden="true" />
              <span>{post.readingTimeMinutes} min de lectura</span>
            </span>
          </div>
        </header>

        {/* Imagen de portada */}
        {post.coverImage && (
          <div className="relative mt-8 aspect-[16/9] max-w-4xl overflow-hidden rounded-xl border border-forja-border bg-forja-obsidian">
            <Image
              src={post.coverImage}
              alt={`Portada de ${post.title}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>
        )}

        {/* Tabla de contenidos en pantallas pequeñas */}
        {hasTableOfContents && (
          <div className="mt-8 max-w-3xl lg:hidden">
            <TableOfContents headings={post.headings} />
          </div>
        )}

        {/* Cuerpo editorial + Barra lateral TOC en escritorio */}
        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className={hasTableOfContents ? "lg:col-span-8" : "lg:col-span-9"}>
            <MdxContent source={post.content} />

            {/* Etiquetas */}
            {post.tags.length > 0 && (
              <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-forja-border pt-6">
                <span className="font-mono text-xs text-forja-muted">Etiquetas:</span>
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="muted">
                    #{tag}
                  </Badge>
                ))}
              </div>
            )}

            {/* Compartir */}
            <div className="mt-8">
              <ShareButtons title={post.title} slug={post.slug} />
            </div>

            {/* Navegación artículo anterior y siguiente */}
            {(post.previousPost || post.nextPost) && (
              <nav
                aria-label="Navegación entre artículos"
                className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                {post.previousPost ? (
                  <Link
                    href={`/blog/${post.previousPost.slug}`}
                    className="group flex flex-col justify-between rounded-xl border border-forja-border bg-forja-obsidian p-5 transition-colors hover:border-forja-neon/45"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-forja-muted">
                      <ArrowLeft className="h-3.5 w-3.5 text-forja-neon" aria-hidden="true" />
                      Artículo anterior
                    </span>
                    <span className="mt-2 line-clamp-2 text-sm font-semibold text-forja-white group-hover:text-forja-neon">
                      {post.previousPost.title}
                    </span>
                  </Link>
                ) : (
                  <div className="hidden sm:block" />
                )}

                {post.nextPost && (
                  <Link
                    href={`/blog/${post.nextPost.slug}`}
                    className="group flex flex-col justify-between rounded-xl border border-forja-border bg-forja-obsidian p-5 text-left transition-colors hover:border-forja-neon/45 sm:items-end sm:text-right"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-forja-muted">
                      Artículo siguiente
                      <ArrowRight className="h-3.5 w-3.5 text-forja-neon" aria-hidden="true" />
                    </span>
                    <span className="mt-2 line-clamp-2 text-sm font-semibold text-forja-white group-hover:text-forja-neon">
                      {post.nextPost.title}
                    </span>
                  </Link>
                )}
              </nav>
            )}
          </div>

          {/* Barra lateral fija en escritorio */}
          {hasTableOfContents && (
            <aside className="hidden lg:col-span-4 lg:block">
              <div className="sticky top-24">
                <TableOfContents headings={post.headings} />
              </div>
            </aside>
          )}
        </div>

        {/* Artículos relacionados */}
        {post.relatedPosts.length > 0 && (
          <section className="mt-16 border-t border-forja-border pt-12">
            <SectionHeader
              eyebrow="seguir leyendo"
              title="Artículos relacionados"
              className="mb-8"
            />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {post.relatedPosts.map((related) => (
                <PostCard key={related.slug} post={related} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </article>
  );
}
