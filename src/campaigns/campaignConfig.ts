/**
 * Configuración común de las tres landings de campaña.
 *
 * Aquí vive solo la identidad de cada campaña (ruta, SEO, mensaje de WhatsApp,
 * etiquetas de CTA y acento visual). El contenido largo y la estructura de cada
 * página viven en su propio archivo dentro de `src/campaigns/pages/`, para que
 * cada campaña pueda tener secciones y argumentos distintos.
 */

import { BRAND, SITE_URL } from "../lib/site";
import { lang, localePath, t } from "../lib/i18n";

export { BRAND, SITE_URL };

export type CampaignId =
  "web-para-negocios" | "tienda-online" | "sistemas-a-medida";

/** Acento cromático dominante de cada landing (todas parten del azul de marca). */
export type CampaignAccent = "cyan" | "amber" | "blue";

export interface CampaignConfig {
  id: CampaignId;
  /** Nombre legible de la campaña, usado en analítica y en el mensaje. */
  name: string;
  path: string;
  accent: CampaignAccent;
  seo: {
    title: string;
    description: string;
    canonical: string;
  };
  whatsapp: {
    /** Mensaje base que verá el asesor al recibir el lead. */
    message: string;
  };
  cta: {
    primary: string;
    final: string;
    floating: string;
  };
}

export const CAMPAIGNS: Record<CampaignId, CampaignConfig> = {
  "web-para-negocios": {
    id: "web-para-negocios",
    name: "Web para Negocios",
    path: "/web-para-negocios",
    accent: "cyan",
    seo: {
      title: `Páginas web para negocios | ${BRAND}`,
      description:
        "Creamos páginas web profesionales para negocios locales, consultorios y emprendedores: información clara, WhatsApp integrado y formulario de contacto. Cotización personalizada.",
      canonical: `${SITE_URL}/web-para-negocios`,
    },
    whatsapp: {
      message:
        "Hola, llegué desde la campaña Web para Negocios. Quiero información para crear una página web para mi negocio.",
    },
    cta: {
      primary: "Quiero una web para mi negocio",
      final: "Quiero una web para mi negocio",
      floating: "Escríbenos por WhatsApp",
    },
  },

  "tienda-online": {
    id: "tienda-online",
    name: "Tienda Online",
    path: "/tienda-online",
    accent: "amber",
    seo: {
      title: `Tiendas online para vender por internet | ${BRAND}`,
      description:
        "Creamos tu tienda online con catálogo por categorías, carrito, pedidos por WhatsApp y panel para administrar productos. Cuéntanos qué vendes y te preparamos una propuesta.",
      canonical: `${SITE_URL}/tienda-online`,
    },
    whatsapp: {
      message:
        "Hola, llegué desde la campaña Tienda Online. Quiero información para vender mis productos por internet.",
    },
    cta: {
      primary: "Quiero vender por internet",
      final: "Quiero vender por internet",
      floating: "Conversemos por WhatsApp",
    },
  },

  "sistemas-a-medida": {
    id: "sistemas-a-medida",
    name: "Sistemas a Medida",
    path: "/sistemas-a-medida",
    accent: "blue",
    seo: {
      title: `Sistemas y automatización a medida | ${BRAND}`,
      description:
        "Desarrollamos sistemas web, paneles de control y automatizaciones a medida para reducir trabajo manual y centralizar la operación de tu empresa. Solicita una evaluación.",
      canonical: `${SITE_URL}/sistemas-a-medida`,
    },
    whatsapp: {
      message:
        "Hola, llegué desde la campaña Sistemas a Medida. Quiero evaluar un proceso de mi empresa para desarrollar una solución.",
    },
    cta: {
      primary: "Quiero evaluar mi proceso",
      final: "Quiero evaluar mi proceso",
      floating: "Solicitar una evaluación",
    },
  },
};

export function getCampaign(id: CampaignId): CampaignConfig {
  const base = CAMPAIGNS[id];
  if (lang === "es") return base;
  const path = localePath(base.path);
  const common = { ...base, path };
  if (id === "web-para-negocios")
    return {
      ...common,
      name: t(base.name, "Business Websites", "Unternehmenswebsites"),
      seo: {
        title: t(
          base.seo.title,
          `Business websites | ${BRAND}`,
          `Unternehmenswebsites | ${BRAND}`,
        ),
        description: t(
          base.seo.description,
          "Professional websites for local businesses, practices and entrepreneurs, with clear information, integrated WhatsApp and a contact form. Request a personalized quote.",
          "Professionelle Websites für lokale Unternehmen, Praxen und Unternehmer mit klaren Informationen, WhatsApp und Kontaktformular. Individuelles Angebot.",
        ),
        canonical: SITE_URL + path,
      },
      whatsapp: {
        message: t(
          base.whatsapp.message,
          "Hello, I came from the Business Websites campaign. I would like information about creating a website for my business.",
          "Hallo, ich komme über die Kampagne Unternehmenswebsites. Ich hätte gerne Informationen zur Erstellung einer Website für mein Unternehmen.",
        ),
      },
      cta: {
        primary: t(
          base.cta.primary,
          "I want a website for my business",
          "Ich möchte eine Unternehmenswebsite",
        ),
        final: t(
          base.cta.final,
          "I want a website for my business",
          "Ich möchte eine Unternehmenswebsite",
        ),
        floating: t(
          base.cta.floating,
          "Message us on WhatsApp",
          "Schreiben Sie uns per WhatsApp",
        ),
      },
    };
  if (id === "tienda-online")
    return {
      ...common,
      name: t(base.name, "Online Store", "Onlineshop"),
      seo: {
        title: t(
          base.seo.title,
          `Online stores for selling online | ${BRAND}`,
          `Onlineshops für den Online-Verkauf | ${BRAND}`,
        ),
        description: t(
          base.seo.description,
          "We build your online store with a categorized catalog, shopping cart, WhatsApp orders and product management. Tell us what you sell and we'll prepare a proposal.",
          "Wir erstellen Ihren Onlineshop mit kategorisiertem Katalog, Warenkorb, WhatsApp-Bestellungen und Produktverwaltung. Erzählen Sie uns von Ihrem Sortiment und erhalten Sie ein Angebot.",
        ),
        canonical: SITE_URL + path,
      },
      whatsapp: {
        message: t(
          base.whatsapp.message,
          "Hello, I came from the Online Store campaign. I would like information about selling my products online.",
          "Hallo, ich komme über die Onlineshop-Kampagne. Ich hätte gerne Informationen, wie ich meine Produkte online verkaufen kann.",
        ),
      },
      cta: {
        primary: t(
          base.cta.primary,
          "I want to sell online",
          "Ich möchte online verkaufen",
        ),
        final: t(
          base.cta.final,
          "I want to sell online",
          "Ich möchte online verkaufen",
        ),
        floating: t(
          base.cta.floating,
          "Let's talk on WhatsApp",
          "Kontakt per WhatsApp",
        ),
      },
    };
  return {
    ...common,
    name: t(base.name, "Custom Software", "Individuelle Software"),
    seo: {
      title: t(
        base.seo.title,
        `Custom systems and automation | ${BRAND}`,
        `Individuelle Systeme und Automatisierung | ${BRAND}`,
      ),
      description: t(
        base.seo.description,
        "Custom web systems, dashboards and automation that reduce manual work and centralize your business operations. Request an assessment.",
        "Individuelle Websysteme, Dashboards und Automatisierung, um manuelle Arbeit zu reduzieren und Abläufe zu zentralisieren. Einschätzung anfragen.",
      ),
      canonical: SITE_URL + path,
    },
    whatsapp: {
      message: t(
        base.whatsapp.message,
        "Hello, I came from the Custom Software campaign. I would like to assess a business process to develop a solution.",
        "Hallo, ich komme über die Kampagne Individuelle Software. Ich möchte einen Unternehmensprozess prüfen lassen, um eine Lösung zu entwickeln.",
      ),
    },
    cta: {
      primary: t(
        base.cta.primary,
        "I want to assess my process",
        "Ich möchte meinen Prozess prüfen lassen",
      ),
      final: t(
        base.cta.final,
        "I want to assess my process",
        "Ich möchte meinen Prozess prüfen lassen",
      ),
      floating: t(
        base.cta.floating,
        "Request an assessment",
        "Einschätzung anfragen",
      ),
    },
  };
}

export function localizedService(id: CampaignId): {
  name: string;
  short: string;
  path: string;
} {
  if (id === "web-para-negocios")
    return {
      name: t(
        "Páginas web para negocios",
        "Business websites",
        "Unternehmenswebsites",
      ),
      short: t(
        "Presencia profesional para negocios locales, consultorios y emprendedores.",
        "Professional online presence for local businesses, practices and entrepreneurs.",
        "Professioneller Online-Auftritt für lokale Betriebe, Praxen und Unternehmer.",
      ),
      path: localePath("/web-para-negocios"),
    };
  if (id === "tienda-online")
    return {
      name: t("Tiendas online", "Online stores", "Onlineshops"),
      short: t(
        "Catálogo, carrito y pedidos ordenados para vender por internet.",
        "Catalog, cart and organized orders for online selling.",
        "Katalog, Warenkorb und geordnete Bestellungen für den Online-Verkauf.",
      ),
      path: localePath("/tienda-online"),
    };
  return {
    name: t(
      "Sistemas a medida y automatización",
      "Custom software and automation",
      "Individuelle Systeme und Automatisierung",
    ),
    short: t(
      "Sistemas web, dashboards e integraciones para reducir trabajo manual.",
      "Web systems, dashboards and integrations to reduce manual work.",
      "Websysteme, Dashboards und Integrationen zur Reduzierung manueller Arbeit.",
    ),
    path: localePath("/sistemas-a-medida"),
  };
}
