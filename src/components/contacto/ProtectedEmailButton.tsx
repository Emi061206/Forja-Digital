"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ProtectedEmailButtonProps {
  userPart: string;
  domainPart: string;
}

/**
 * Evita dejar el correo electrónico impreso como texto plano o `mailto:` directo
 * en el HTML estático exportado (`out/`), ensamblándolo únicamente cuando una
 * persona interactúa en el navegador.
 */
export function ProtectedEmailButton({
  userPart,
  domainPart,
}: ProtectedEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const [revealed, setRevealed] = useState(false);

  function buildEmail(): string {
    return `${userPart}@${domainPart}`;
  }

  function handleOpenMailClient() {
    setRevealed(true);
    window.location.href = `mailto:${buildEmail()}`;
  }

  async function handleCopyEmail() {
    const email = buildEmail();
    setRevealed(true);
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Si el navegador bloquea el portapapeles, al menos revelamos la dirección al usuario
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2.5">
        <Button variant="secondary" size="sm" onClick={handleOpenMailClient}>
          <Mail className="h-4 w-4 text-forja-neon" aria-hidden="true" />
          <span>Abrir cliente de correo</span>
        </Button>

        <Button variant="ghost" size="sm" onClick={handleCopyEmail}>
          {copied ? (
            <>
              <Check className="h-4 w-4 text-forja-neon" aria-hidden="true" />
              <span className="text-forja-neon">Correo copiado</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>Copiar dirección</span>
            </>
          )}
        </Button>
      </div>

      {revealed && (
        <p className="font-mono text-xs text-forja-neon" aria-live="polite">
          {buildEmail()}
        </p>
      )}
    </div>
  );
}
