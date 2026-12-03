import type { SiteLocale } from "../hooks/use-locale";

export const HOUSE_EMAIL = "info@manahouserio.com";
export const HOUSE_PHONE_DISPLAY = "+55 21 99523-2255";
export const HOUSE_PHONE_TEL = "+5521995232255";
export const HOUSE_WHATSAPP = "5521995232255";
export const HOUSE_ADDRESS =
  "Rua Barão da Torre, 334A, Ipanema, Rio de Janeiro - RJ, Brasil.";

export function mapsUrl(address = HOUSE_ADDRESS) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export function sessionMessage(locale: SiteLocale, service?: string) {
  if (locale === "pt") {
    return service
      ? `Olá! Gostaria de agendar uma sessão de ${service}.`
      : "Olá! Gostaria de agendar uma sessão.";
  }
  return service
    ? `Hi! I’d like to book a session: ${service}.`
    : "Hi! I’d like to book a session.";
}

export function whatsappHref(message: string) {
  return `https://wa.me/${HOUSE_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export function ContactLine({ className = "" }: { className?: string }) {
  return (
    <span className={className}>
      <a href={`mailto:${HOUSE_EMAIL}`} className="transition-opacity hover:opacity-55">
        {HOUSE_EMAIL}
      </a>
      <span aria-hidden> · </span>
      <a href={`tel:${HOUSE_PHONE_TEL}`} className="transition-opacity hover:opacity-55">
        {HOUSE_PHONE_DISPLAY}
      </a>
    </span>
  );
}
