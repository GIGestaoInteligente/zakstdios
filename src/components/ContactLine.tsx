export const HOUSE_EMAIL = "info@manahouserio.com";
export const HOUSE_PHONE_DISPLAY = "+55 21 99523-2255";
export const HOUSE_PHONE_TEL = "+5521995232255";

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
