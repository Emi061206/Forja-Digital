import Image from "next/image";
import type { EventGalleryItem } from "@/types/content";

interface EventGalleryProps {
  items: EventGalleryItem[];
}

/**
 * Galería responsive y accesible para documentar fotografías de actividades y eventos.
 */
export function EventGallery({ items }: EventGalleryProps) {
  if (items.length === 0) return null;

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold tracking-tight text-forja-white sm:text-2xl">
        Fotografías de la actividad
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {items.map((item, index) => (
          <figure
            key={`${item.image}-${index}`}
            className="overflow-hidden rounded-xl border border-forja-border bg-forja-obsidian"
          >
            <div className="relative aspect-[16/10] w-full bg-forja-black">
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <figcaption className="border-t border-forja-border/70 px-4 py-2.5 text-xs text-forja-muted">
              {item.alt}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
