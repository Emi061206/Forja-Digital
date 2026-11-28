"use client";

import { useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import { siteConfig } from "@/config/site";

interface ShareButtonsProps {
  title: string;
  slug: string;
}

/**
 * Controles sobrios para compartir una publicación en redes profesionales/técnicas
 * o copiar su enlace canónico (sin usar WhatsApp).
 */
export function ShareButtons({ title, slug }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const canonicalUrl = `${siteConfig.url}/blog/${slug}`;

  const shareOnXUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    title
  )}&url=${encodeURIComponent(canonicalUrl)}`;

  const shareOnLinkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    canonicalUrl
  )}`;

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href || canonicalUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Silencioso si el navegador restringe el acceso al portapapeles
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-forja-border bg-forja-obsidian/90 px-5 py-4">
      <span className="inline-flex items-center gap-2 font-mono text-xs text-forja-muted">
        <Share2 className="h-4 w-4 text-forja-neon" aria-hidden="true" />
        Compartir artículo:
      </span>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-forja-border bg-forja-black px-3 py-1.5 font-mono text-xs text-forja-white transition-colors hover:border-forja-neon/50"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-forja-neon" aria-hidden="true" />
              <span className="text-forja-neon">Enlace copiado</span>
            </>
          ) : (
            <>
              <Link2 className="h-3.5 w-3.5 text-forja-muted" aria-hidden="true" />
              <span>Copiar enlace</span>
            </>
          )}
        </button>

        <a
          href={shareOnXUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded-lg border border-forja-border bg-forja-black px-3 py-1.5 font-mono text-xs text-forja-muted transition-colors hover:border-forja-neon/50 hover:text-forja-white"
        >
          X / Twitter
        </a>

        <a
          href={shareOnLinkedInUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded-lg border border-forja-border bg-forja-black px-3 py-1.5 font-mono text-xs text-forja-muted transition-colors hover:border-forja-neon/50 hover:text-forja-white"
        >
          LinkedIn
        </a>
      </div>
    </div>
  );
}
