import type { SiteLocale } from "@/hooks/use-locale";

/** BRL. Português: "R$ 1.490". Inglês: "R$1,490". */
export function formatBrl(amount: number, locale: SiteLocale) {
  const negative = amount < 0;
  const cents = Math.round(Math.abs(amount) * 100);
  const whole = Math.floor(cents / 100);
  const frac = cents % 100;
  const grouped =
    locale === "pt"
      ? String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, ".")
      : String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const prefix = locale === "pt" ? "R$ " : "R$";
  const body =
    frac === 0
      ? `${prefix}${grouped}`
      : locale === "pt"
        ? `${prefix}${grouped},${String(frac).padStart(2, "0")}`
        : `${prefix}${grouped}.${String(frac).padStart(2, "0")}`;
  return negative ? `-${body}` : body;
}
