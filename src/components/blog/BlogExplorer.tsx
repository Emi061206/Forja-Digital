"use client";

import { useMemo, useState } from "react";
import { ArrowUpDown, RotateCcw, Search, Tag } from "lucide-react";
import { BLOG_CATEGORIES, type BlogCategory } from "@/config/site";
import type { BlogPostSummary } from "@/types/content";
import { cn } from "@/lib/utils/cn";
import { PostCard } from "@/components/blog/PostCard";
import { Button } from "@/components/ui/Button";

interface BlogExplorerProps {
  posts: BlogPostSummary[];
}

type SortOrder = "newest" | "oldest";

/**
 * Explorador interactivo del blog (Client Component).
 * Recibe los artículos ya procesados desde el servidor y ejecuta búsqueda,
 * filtrado por categorías/etiquetas y ordenamiento por fecha de forma instantánea.
 */
export function BlogExplorer({ posts }: BlogExplorerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory | "Todas">("Todas");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");

  // Extraer todas las etiquetas únicas presentes en las publicaciones
  const availableTags = useMemo(() => {
    const tagSet = new Set<string>();
    for (const post of posts) {
      for (const tag of post.tags) {
        tagSet.add(tag);
      }
    }
    return Array.from(tagSet).sort((a, b) => a.localeCompare(b));
  }, [posts]);

  // Filtrar y ordenar artículos en memoria según controles activos
  const filteredPosts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const matches = posts.filter((post) => {
      if (selectedCategory !== "Todas" && !post.categories.includes(selectedCategory)) {
        return false;
      }

      if (selectedTag && !post.tags.includes(selectedTag)) {
        return false;
      }

      if (!normalizedQuery) return true;

      const searchableText = [
        post.title,
        post.summary,
        post.author,
        ...post.categories,
        ...post.tags,
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    });

    return matches.sort((a, b) =>
      sortOrder === "newest"
        ? b.date.localeCompare(a.date)
        : a.date.localeCompare(b.date)
    );
  }, [posts, searchQuery, selectedCategory, selectedTag, sortOrder]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedCategory !== "Todas" ||
    selectedTag !== null ||
    sortOrder !== "newest";

  function handleResetFilters() {
    setSearchQuery("");
    setSelectedCategory("Todas");
    setSelectedTag(null);
    setSortOrder("newest");
  }

  return (
    <div className="space-y-8">
      {/* Panel de búsqueda, ordenamiento y filtros */}
      <div className="space-y-5 rounded-xl border border-forja-border bg-forja-obsidian/95 p-4 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {/* Buscador funcional */}
          <div className="relative flex-1">
            <label htmlFor="blog-search" className="sr-only">
              Buscar artículos por título, tema o etiqueta
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-forja-muted"
              aria-hidden="true"
            />
            <input
              id="blog-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Buscar tutoriales, tecnologías o temas..."
              className="h-11 w-full rounded-lg border border-forja-border bg-forja-black pr-4 pl-10 text-sm text-forja-white placeholder:text-forja-muted focus:border-forja-neon focus:outline-none"
            />
          </div>

          {/* Selector de orden cronológico */}
          <div className="flex items-center gap-2">
            <label htmlFor="blog-sort" className="sr-only">
              Ordenar artículos por fecha
            </label>
            <div className="relative flex items-center">
              <ArrowUpDown
                className="pointer-events-none absolute left-3 h-4 w-4 text-forja-muted"
                aria-hidden="true"
              />
              <select
                id="blog-sort"
                value={sortOrder}
                onChange={(event) => setSortOrder(event.target.value as SortOrder)}
                className="h-11 rounded-lg border border-forja-border bg-forja-black pr-8 pl-9 font-mono text-xs text-forja-white focus:border-forja-neon focus:outline-none"
              >
                <option value="newest">Más recientes primero</option>
                <option value="oldest">Más antiguos primero</option>
              </select>
            </div>

            {hasActiveFilters && (
              <Button
                variant="secondary"
                size="md"
                onClick={handleResetFilters}
                className="h-11"
                aria-label="Restablecer búsqueda y filtros"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Limpiar</span>
              </Button>
            )}
          </div>
        </div>

        {/* Filtro por las 10 categorías oficiales */}
        <div className="space-y-2">
          <span className="block font-mono text-xs text-forja-muted">
            Categorías:
          </span>
          <div
            role="group"
            aria-label="Filtrar por categoría"
            className="flex flex-wrap gap-1.5"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory("Todas")}
              aria-pressed={selectedCategory === "Todas"}
              className={cn(
                "cursor-pointer rounded-md border px-3 py-1.5 font-mono text-xs transition-colors",
                selectedCategory === "Todas"
                  ? "border-forja-neon bg-forja-neon text-forja-black font-semibold"
                  : "border-forja-border bg-forja-black text-forja-muted hover:border-forja-neon/40 hover:text-forja-white"
              )}
            >
              Todas
            </button>

            {BLOG_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() =>
                    setSelectedCategory(isSelected ? "Todas" : category)
                  }
                  aria-pressed={isSelected}
                  className={cn(
                    "cursor-pointer rounded-md border px-3 py-1.5 font-mono text-xs transition-colors",
                    isSelected
                      ? "border-forja-neon bg-forja-neon text-forja-black font-semibold"
                      : "border-forja-border bg-forja-black text-forja-muted hover:border-forja-neon/40 hover:text-forja-white"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filtro por etiquetas */}
        {availableTags.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 border-t border-forja-border/70 pt-4">
            <span className="mr-1 inline-flex items-center gap-1 font-mono text-xs text-forja-muted">
              <Tag className="h-3.5 w-3.5 text-forja-neon/80" aria-hidden="true" />
              Etiquetas:
            </span>
            {availableTags.map((tag) => {
              const isSelected = selectedTag === tag;

              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(isSelected ? null : tag)}
                  aria-pressed={isSelected}
                  className={cn(
                    "cursor-pointer rounded-full border px-2.5 py-0.5 font-mono text-[11px] transition-colors",
                    isSelected
                      ? "border-forja-neon/60 bg-forja-neon/15 text-forja-neon"
                      : "border-forja-border bg-forja-surface/60 text-forja-muted hover:text-forja-white"
                  )}
                >
                  #{tag}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Contador accesible de resultados */}
      <div className="flex items-center justify-between font-mono text-xs text-forja-muted">
        <p aria-live="polite">
          Mostrando <strong className="text-forja-white">{filteredPosts.length}</strong> de{" "}
          {posts.length} {posts.length === 1 ? "publicación" : "publicaciones"}
        </p>
      </div>

      {/* Rejilla de publicaciones o mensaje sin resultados */}
      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-forja-border bg-forja-obsidian p-10 text-center">
          <p className="text-base font-semibold text-forja-white">
            No encontramos publicaciones con esos criterios.
          </p>
          <p className="mt-1.5 text-sm text-forja-muted">
            Prueba con otra palabra clave o selecciona una categoría diferente.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={handleResetFilters}
            className="mt-5"
          >
            Mostrar todos los artículos
          </Button>
        </div>
      )}
    </div>
  );
}
