import { CONTACT_REASONS, type ContactReason } from "@/config/site";

export interface ContactFormValues {
  name: string;
  email: string;
  reason: ContactReason;
  message: string;
  honeypot: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validación pura y tipada del formulario de contacto.
 * Puede probarse de forma aislada y garantiza mensajes de error claros en español.
 */
export function validateContactForm(values: ContactFormValues): {
  isValid: boolean;
  errors: ContactFormErrors;
} {
  const errors: ContactFormErrors = {};

  const trimmedName = values.name.trim();
  if (!trimmedName) {
    errors.name = "Por favor escribe tu nombre.";
  } else if (trimmedName.length < 2) {
    errors.name = "El nombre debe tener al menos 2 caracteres.";
  } else if (trimmedName.length > 100) {
    errors.name = "El nombre no puede superar los 100 caracteres.";
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = "Por favor ingresa tu correo electrónico.";
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "Ingresa una dirección de correo electrónico válida.";
  }

  if (!CONTACT_REASONS.includes(values.reason)) {
    errors.reason = "Selecciona un motivo válido de la lista.";
  }

  const trimmedMessage = values.message.trim();
  if (!trimmedMessage) {
    errors.message = "Por favor escribe tu mensaje.";
  } else if (trimmedMessage.length < 15) {
    errors.message = "Cuéntanos un poco más (mínimo 15 caracteres).";
  } else if (trimmedMessage.length > 2000) {
    errors.message = "El mensaje no debe exceder 2000 caracteres.";
  }

  // Protección anti-spam: un usuario real nunca rellena el campo oculto honeypot
  if (values.honeypot.trim().length > 0) {
    errors.honeypot = "Envío automatizado bloqueado.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
