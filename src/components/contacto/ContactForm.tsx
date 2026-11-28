"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Info, Loader2, Send } from "lucide-react";
import { CONTACT_REASONS, siteConfig, type ContactReason } from "@/config/site";
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from "@/lib/validation/contact";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { InstagramIcon } from "@/components/ui/BrandIcons";

const INITIAL_VALUES: ContactFormValues = {
  name: "",
  email: "",
  reason: "Consultas generales",
  message: "",
  honeypot: "",
};

type SubmitStatus = "idle" | "submitting" | "success" | "error" | "unconfigured";

/**
 * Formulario accesible de contacto con validación tipada, honeypot + control de
 * tiempo contra spam e integración real con Web3Forms o Formspree para sitios estáticos
 * en Firebase Hosting. Si aún no hay credenciales configuradas, jamás simula el envío.
 */
export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [serverError, setServerError] = useState<string>("");
  const mountedAtRef = useRef<number>(Date.now());

  const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() || "";
  const formspreeEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT?.trim() || "";
  const isProviderConfigured = Boolean(web3FormsKey || formspreeEndpoint);

  // Preseleccionar motivo si el visitante llega desde un enlace como `?motivo=Servicios`
  useEffect(() => {
    mountedAtRef.current = Date.now();
    const params = new URLSearchParams(window.location.search);
    const motivoParam = params.get("motivo");

    if (
      motivoParam &&
      (CONTACT_REASONS as readonly string[]).includes(motivoParam)
    ) {
      setValues((prev) => ({ ...prev, reason: motivoParam as ContactReason }));
    }
  }, []);

  function updateField<K extends keyof ContactFormValues>(
    field: K,
    value: ContactFormValues[K]
  ) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === "error" || status === "unconfigured") {
      setStatus("idle");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError("");

    const validation = validateContactForm(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    // Protección anti-bots adicional: envíos en menos de 1.2s desde abrir la página
    if (Date.now() - mountedAtRef.current < 1200) {
      setStatus("error");
      setServerError("Por favor espera un momento antes de enviar el formulario.");
      return;
    }

    // Regla estricta: jamás simular que un mensaje fue enviado si no hay proveedor configurado
    if (!isProviderConfigured) {
      setStatus("unconfigured");
      return;
    }

    setStatus("submitting");

    try {
      let response: Response;

      if (web3FormsKey) {
        const formData = new FormData();
        formData.append("access_key", web3FormsKey);
        formData.append(
          "subject",
          `[Forja Digital · ${values.reason}] Mensaje de ${values.name.trim()}`
        );
        formData.append("from_name", values.name.trim());
        formData.append("name", values.name.trim());
        formData.append("email", values.email.trim());
        formData.append("reason", values.reason);
        formData.append("message", values.message.trim());
        if (values.honeypot.trim()) {
          formData.append("botcheck", values.honeypot.trim());
        }

        response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData,
        });

        const data = (await response.json()) as { success?: boolean };
        if (!response.ok || !data.success) {
          throw new Error("Respuesta no satisfactoria de Web3Forms.");
        }
      } else {
        response = await fetch(formspreeEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            reason: values.reason,
            message: values.message.trim(),
          }),
        });

        if (!response.ok) {
          throw new Error("Respuesta no satisfactoria del servicio de formularios.");
        }
      }

      setStatus("success");
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch {
      setStatus("error");
      setServerError(
        "No pudimos entregar el mensaje en este momento. Puedes escribirnos directamente por Instagram o correo electrónico."
      );
    }
  }

  return (
    <Card className="p-6 sm:p-8">
      <div className="mb-6 space-y-1.5">
        <h2 className="text-xl font-bold tracking-tight text-forja-white sm:text-2xl">
          Envíanos un mensaje
        </h2>
        <p className="text-sm text-forja-muted">
          Completa los campos y te responderemos a la brevedad. Todos los campos son
          obligatorios.
        </p>
      </div>

      {!isProviderConfigured && (
        <div
          role="note"
          className="mb-6 flex items-start gap-3 rounded-lg border border-amber-500/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-200"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
          <div>
            <strong className="font-semibold text-amber-100">
              Formulario pendiente de clave de envío:
            </strong>{" "}
            Para recibir mensajes en tu correo sobre Firebase Hosting, configura{" "}
            <code className="rounded bg-forja-black px-1.5 py-0.5 font-mono text-amber-300">
              NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY
            </code>{" "}
            o{" "}
            <code className="rounded bg-forja-black px-1.5 py-0.5 font-mono text-amber-300">
              NEXT_PUBLIC_FORMSPREE_ENDPOINT
            </code>{" "}
            según el archivo <code>.env.example</code>. Mientras tanto, contáctanos por{" "}
            <strong>Instagram</strong> o mediante el botón de correo.
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Campo honeypot invisible para usuarios humanos y lectores de pantalla */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">No rellenar este campo</label>
          <input
            id="contact-website"
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.honeypot}
            onChange={(e) => updateField("honeypot", e.target.value)}
          />
        </div>

        {/* Nombre */}
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-sm font-medium text-forja-white"
          >
            Nombre
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => updateField("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="Tu nombre o el de tu iniciativa"
            className="h-11 w-full rounded-lg border border-forja-border bg-forja-black px-3.5 text-sm text-forja-white placeholder:text-forja-muted focus:border-forja-neon focus:outline-none"
          />
          {errors.name && (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-1.5 text-xs text-red-400"
            >
              {errors.name}
            </p>
          )}
        </div>

        {/* Correo electrónico */}
        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-sm font-medium text-forja-white"
          >
            Correo electrónico
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            placeholder="nombre@ejemplo.com"
            className="h-11 w-full rounded-lg border border-forja-border bg-forja-black px-3.5 text-sm text-forja-white placeholder:text-forja-muted focus:border-forja-neon focus:outline-none"
          />
          {errors.email && (
            <p
              id="contact-email-error"
              role="alert"
              className="mt-1.5 text-xs text-red-400"
            >
              {errors.email}
            </p>
          )}
        </div>

        {/* Motivo */}
        <div>
          <label
            htmlFor="contact-reason"
            className="mb-1.5 block text-sm font-medium text-forja-white"
          >
            Motivo de contacto
          </label>
          <select
            id="contact-reason"
            name="reason"
            value={values.reason}
            onChange={(e) => updateField("reason", e.target.value as ContactReason)}
            aria-invalid={Boolean(errors.reason)}
            aria-describedby={errors.reason ? "contact-reason-error" : undefined}
            className="h-11 w-full rounded-lg border border-forja-border bg-forja-black px-3.5 text-sm text-forja-white focus:border-forja-neon focus:outline-none"
          >
            {CONTACT_REASONS.map((reason) => (
              <option key={reason} value={reason}>
                {reason}
              </option>
            ))}
          </select>
          {errors.reason && (
            <p
              id="contact-reason-error"
              role="alert"
              className="mt-1.5 text-xs text-red-400"
            >
              {errors.reason}
            </p>
          )}
        </div>

        {/* Mensaje */}
        <div>
          <label
            htmlFor="contact-message"
            className="mb-1.5 block text-sm font-medium text-forja-white"
          >
            Mensaje
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            value={values.message}
            onChange={(e) => updateField("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            placeholder="Cuéntanos sobre tu proyecto, propuesta de colaboración o consulta..."
            className="w-full rounded-lg border border-forja-border bg-forja-black p-3.5 text-sm leading-relaxed text-forja-white placeholder:text-forja-muted focus:border-forja-neon focus:outline-none"
          />
          {errors.message && (
            <p
              id="contact-message-error"
              role="alert"
              className="mt-1.5 text-xs text-red-400"
            >
              {errors.message}
            </p>
          )}
        </div>

        {/* Botón de envío con estado de carga */}
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Enviando mensaje...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Enviar mensaje</span>
            </>
          )}
        </Button>

        {/* Estado: Confirmación real de envío */}
        {status === "success" && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-start gap-3 rounded-lg border border-forja-neon/40 bg-forja-neon/10 p-4 text-sm text-forja-white"
          >
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-forja-neon"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-forja-neon">
                ¡Mensaje enviado correctamente!
              </p>
              <p className="mt-0.5 text-xs text-zinc-300">
                Gracias por escribir a {siteConfig.name}. Revisaremos tu mensaje pronto.
              </p>
            </div>
          </div>
        )}

        {/* Estado: Proveedor aún no configurado (nunca simula éxito) */}
        {status === "unconfigured" && (
          <div
            role="alert"
            className="space-y-3 rounded-lg border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-100"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-amber-300"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold">
                  El mensaje NO fue enviado porque el servicio de formulario aún no está configurado.
                </p>
                <p className="mt-1 text-xs text-amber-200/90">
                  Tus datos se validaron correctamente, pero para evitar simular un envío
                  falso te invitamos a escribirnos directamente en nuestro canal oficial:
                </p>
              </div>
            </div>
            <ButtonLink
              href={siteConfig.links.instagram}
              external
              variant="primary"
              size="sm"
            >
              <InstagramIcon className="h-4 w-4" />
              <span>Escribir por Instagram ahora</span>
            </ButtonLink>
          </div>
        )}

        {/* Estado: Error de red o servidor */}
        {status === "error" && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-200"
          >
            <AlertCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-red-400"
              aria-hidden="true"
            />
            <p>{serverError}</p>
          </div>
        )}
      </form>
    </Card>
  );
}
