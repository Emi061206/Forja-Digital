"use client";

import { useState } from "react";
import { PROJECT_STATUSES, type ProjectStatus } from "@/config/site";
import type { OpenSourceProject } from "@/types/content";
import { cn } from "@/lib/utils/cn";
import { ProjectCard } from "@/components/proyectos/ProjectCard";

interface ProjectsExplorerProps {
  projects: OpenSourceProject[];
}

/**
 * Permite filtrar proyectos por su estado técnico ("En desarrollo", "Disponible",
 * "Experimental", "Archivado") o visualizar todo el catálogo.
 */
export function ProjectsExplorer({ projects }: ProjectsExplorerProps) {
  const [selectedStatus, setSelectedStatus] = useState<ProjectStatus | "Todos">(
    "Todos"
  );

  if (projects.length === 0) {
    return (
      <div className="rounded-xl border border-forja-neon/25 bg-forja-obsidian p-10 text-center sm:p-14">
        <p className="font-mono text-2xl font-bold tracking-tight text-forja-neon sm:text-3xl">
          Muy pronto...
        </p>
        <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-forja-muted">
          Estamos preparando y documentando nuestros primeros proyectos de código
          abierto para compartirlos aquí.
        </p>
      </div>
    );
  }

  const visibleProjects =
    selectedStatus === "Todos"
      ? projects
      : projects.filter((project) => project.status === selectedStatus);

  return (
    <div className="space-y-8">
      {/* Barra de filtro por estado */}
      <div
        role="group"
        aria-label="Filtrar proyectos por estado"
        className="flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          onClick={() => setSelectedStatus("Todos")}
          aria-pressed={selectedStatus === "Todos"}
          className={cn(
            "cursor-pointer rounded-md border px-3.5 py-1.5 font-mono text-xs transition-colors",
            selectedStatus === "Todos"
              ? "border-forja-neon bg-forja-neon font-semibold text-forja-black"
              : "border-forja-border bg-forja-obsidian text-forja-muted hover:border-forja-neon/40 hover:text-forja-white"
          )}
        >
          Todos ({projects.length})
        </button>

        {PROJECT_STATUSES.map((status) => {
          const isSelected = selectedStatus === status;
          const count = projects.filter((p) => p.status === status).length;

          return (
            <button
              key={status}
              type="button"
              onClick={() => setSelectedStatus(isSelected ? "Todos" : status)}
              aria-pressed={isSelected}
              className={cn(
                "cursor-pointer rounded-md border px-3.5 py-1.5 font-mono text-xs transition-colors",
                isSelected
                  ? "border-forja-neon bg-forja-neon font-semibold text-forja-black"
                  : "border-forja-border bg-forja-obsidian text-forja-muted hover:border-forja-neon/40 hover:text-forja-white"
              )}
            >
              {status} ({count})
            </button>
          );
        })}
      </div>

      {/* Cuadrícula de proyectos */}
      {visibleProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-forja-border bg-forja-obsidian p-8 text-center text-sm text-forja-muted">
          No hay proyectos registrados actualmente bajo el estado «{selectedStatus}».
        </div>
      )}
    </div>
  );
}
