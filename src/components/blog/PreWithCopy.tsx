"use client";

import { useRef, useState, type HTMLAttributes } from "react";
import { Check, Copy, Terminal } from "lucide-react";

/**
 * Envuelve cada bloque `<pre>` generado por Shiki en MDX para agregar una
 * cabecera estilo terminal y un botón funcional de copiar código al portapapeles.
 */
export function PreWithCopy({
  children,
  ...props
}: HTMLAttributes<HTMLPreElement> & { "data-language"?: string }) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  const language = props["data-language"] || "code";

  async function handleCopy() {
    const codeText = preRef.current?.innerText ?? "";
    if (!codeText) return;

    try {
      await navigator.clipboard.writeText(codeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silencioso si el navegador bloquea el portapapeles
    }
  }

  return (
    <div className="not-prose my-6 overflow-hidden rounded-xl border border-forja-border bg-forja-obsidian">
      <div className="flex items-center justify-between border-b border-forja-border bg-forja-surface/70 px-4 py-2">
        <span className="inline-flex items-center gap-2 font-mono text-xs text-forja-muted uppercase">
          <Terminal className="h-3.5 w-3.5 text-forja-neon" aria-hidden="true" />
          {language}
        </span>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Código copiado" : "Copiar bloque de código"}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-forja-border bg-forja-black px-2.5 py-1 font-mono text-xs text-forja-muted transition-colors hover:border-forja-neon/50 hover:text-forja-white"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-forja-neon" aria-hidden="true" />
              <span className="text-forja-neon">Copiado</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copiar</span>
            </>
          )}
        </button>
      </div>

      <pre
        ref={preRef}
        {...props}
        className="overflow-x-auto p-4 font-mono text-sm leading-relaxed"
      >
        {children}
      </pre>
    </div>
  );
}
