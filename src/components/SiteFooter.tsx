import { Link } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import symbol from "../assets/MANAHOUSE_Logo-A.svg";
import wordmark from "../assets/MANAHOUSE_Wordmark-Hor-A-Rio.svg";
import { HOUSE_EMAIL, HOUSE_PHONE_TEL, mapsUrl } from "./ContactLine";
import { siteCopy, t } from "../data/content";
import type { SiteLocale } from "../hooks/use-locale";

/** Navegação — ordem da referência */
const nav = [
  { to: "/" as const, label: siteCopy.nav.home },
  { to: "/" as const, hash: "sobre", label: { pt: "Sobre", en: "About" } },
  { to: "/especialidades" as const, label: siteCopy.nav.especialidades },
  { to: "/blog" as const, label: siteCopy.nav.blog },
  { to: "/vlog" as const, label: siteCopy.nav.vlog },
  { to: "/contato" as const, label: siteCopy.nav.contato },
];

const serviceHours = {
  pt: "Seg–Sex · 7h às 21h",
  en: "Mon–Fri · 7am to 9pm",
};

function FooterBody({
  locale,
  closer = false,
  compact = false,
  showBottom = true,
}: {
  locale: SiteLocale;
  closer?: boolean;
  compact?: boolean;
  showBottom?: boolean;
}) {
  const logoAlt = "Mana House AMO logo Ipanema Rio de Janeiro";

  return (
    <>
      <div className={`site-footer-wordmark-wrap ${closer ? "is-closer" : ""}`}>
        <img
          src={wordmark}
          alt="MANA HOUSE"
          className="site-footer-wordmark"
          draggable={false}
        />
      </div>

      <div
        className={`site-footer-cols ${
          compact ? "is-compact" : ""
        } ${closer ? "is-closer" : ""}`}
      >
        <div className="site-footer-cols-spacer" aria-hidden />
        <div className="site-footer-cols-grid">
          <ul>
            {nav.map((n) => (
              <li key={`${n.to}-${"hash" in n ? n.hash : ""}-${t(n.label, locale)}`}>
                <Link to={n.to} hash={"hash" in n ? n.hash : undefined}>
                  {t(n.label, locale)}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="site-footer-facts">
            <li>
              <MapPin size={16} strokeWidth={1.5} aria-hidden />
              <a href={mapsUrl()}>
                Rua Barão da Torre, 334A
                <br />
                Ipanema · Rio de Janeiro, RJ
              </a>
            </li>
            <li>
              <Mail size={16} strokeWidth={1.5} aria-hidden />
              <a href={`mailto:${HOUSE_EMAIL}`}>{HOUSE_EMAIL}</a>
            </li>
            <li>
              <Phone size={16} strokeWidth={1.5} aria-hidden />
              <a href={`tel:${HOUSE_PHONE_TEL}`}>+55 (21) 99523-2255</a>
            </li>
          </ul>
          <ul className="site-footer-hours">
            <li>
              <Clock size={16} strokeWidth={1.5} aria-hidden />
              <span>{serviceHours[locale]}</span>
            </li>
          </ul>
        </div>
      </div>

      {closer ? <div className="site-footer-push" aria-hidden /> : null}

      {showBottom ? (
        <div className={`site-footer-bottom ${closer ? "is-closer" : ""}`}>
          <p className="site-footer-tagline">
            {locale === "pt" ? (
              <>
                Recovery,
                <br />
                Ritual,
                <br />
                Belonging
              </>
            ) : (
              <>
                Recovery,
                <br />
                Ritual,
                <br />
                Belonging
              </>
            )}
          </p>
          <img
            src={symbol}
            alt={logoAlt}
            className="site-footer-symbol"
            draggable={false}
          />
        </div>
      ) : null}
    </>
  );
}

export function SiteFooter({
  locale,
  className = "",
  compact = false,
  closer = false,
}: {
  locale: SiteLocale;
  className?: string;
  compact?: boolean;
  closer?: boolean;
}) {
  const showBottom = closer || !compact;

  if (closer) {
    return (
      <footer
        className={`site-footer site-footer--closer relative flex flex-col overflow-x-hidden bg-[#bdc9ad] text-[#171717] ${className}`}
      >
        <FooterBody locale={locale} closer showBottom />
      </footer>
    );
  }

  return (
    <footer
      className={`site-footer relative overflow-x-hidden bg-[#bdc9ad] text-[#171717] ${
        compact ? "is-compact" : ""
      } ${className}`}
    >
      <FooterBody locale={locale} compact={compact} showBottom={showBottom} />
    </footer>
  );
}
