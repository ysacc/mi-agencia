import React from "react";
import { BRAND } from "../campaignConfig";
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
const links: Record<string,[string,string]> = {
  "/web-para-negocios":["/en/business-websites","/de/unternehmenswebseiten"],
  "/tienda-online":["/en/online-stores","/de/online-shops"],
  "/sistemas-a-medida":["/en/custom-software","/de/individuelle-software"],
};
const CampaignHeader: React.FC = () => {
  const [en,de] = links[useCampaign().path] ?? ["/en","/de"];
  return (
  <header className="cmp-header">
    <div className="cmp-container cmp-header-inner">
      <a
        className="cmp-brand"
        href={withUtm("/")}
        aria-label={`${BRAND} — inicio`}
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

      <a className="cmp-header-back" href={withUtm("/")}>
        <span aria-hidden="true">←</span> Ir al sitio principal
      </a>
      <span className="cmp-header-back" aria-label="Idioma"><a href={withUtm(en)} lang="en">EN</a> · <a href={withUtm(de)} lang="de">DE</a></span>
    </div>
  </header>
  );
};

export default CampaignHeader;
