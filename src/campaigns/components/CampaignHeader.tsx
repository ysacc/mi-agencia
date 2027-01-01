import React from "react";
import { BRAND } from "../campaignConfig";
import { lang, localePath, t } from "../../lib/i18n";
import { useCampaign } from "../lib/campaignContext";
import { withUtm } from "../../lib/utm";

/**
 * Encabezado reducido: sin navegación que distraiga.
 * Solo marca + enlace discreto de vuelta al sitio principal.
 *
 * El icono (`/images/favicon-192.png`) y la imagen Open Graph
 * (`/images/logo-og.jpg`) se generan a partir de `/images/logoempresa.png`.
 * Si cambia el logo, hay que regenerar esos derivados.
 */
const CampaignHeader: React.FC = () => {
  const campaign = useCampaign();
  const spanishPath = "/" + campaign.id;
  return (
    <header className="cmp-header">
      <div className="cmp-container cmp-header-inner">
        <a
          className="cmp-brand"
          href={withUtm(localePath("/"))}
          aria-label={`${BRAND} — ${t("inicio", "home", "Start")}`}
        >
          <img
            className="cmp-brand-logo"
            src="/images/favicon-192.png"
            alt=""
            width={40}
            height={40}
            decoding="async"
          />
          <span className="cmp-brand-text">
            BR <span className="cmp-brand-accent">Digital System</span>
          </span>
        </a>

        <a className="cmp-header-back" href={withUtm(localePath("/"))}>
          <span aria-hidden="true">←</span>{" "}
          {t("Ir al sitio principal", "Go to main site", "Zur Hauptwebsite")}
        </a>
        <span
          className="cmp-header-back"
          aria-label={t("Idioma", "Language", "Sprache")}
        >
          <a
            href={withUtm(spanishPath)}
            lang="es"
            aria-current={lang === "es" ? "page" : undefined}
            aria-label="Español"
          >
            ES
          </a>{" "}
          ·{" "}
          <a
            href={withUtm(localePath(spanishPath, "en"))}
            lang="en"
            aria-current={lang === "en" ? "page" : undefined}
            aria-label="English"
          >
            EN
          </a>{" "}
          ·{" "}
          <a
            href={withUtm(localePath(spanishPath, "de"))}
            lang="de"
            aria-current={lang === "de" ? "page" : undefined}
            aria-label="Deutsch"
          >
            DE
          </a>
        </span>
      </div>
    </header>
  );
};

export default CampaignHeader;
