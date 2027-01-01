import { t } from "../lib/i18n.ts";

export type PlanId = "esencial" | "negocio" | "profesional";
export interface WebPlan {
  id: PlanId;
  name: string;
  price: number;
  sections: number;
  pages: number;
  description: string;
  features: string[];
  featured?: boolean;
}
export const EXTRA_SECTION_PRICE = 80;
export const PLANS: readonly WebPlan[] = [
  {
    id: "esencial",
    name: "Web Emprendedor",
    price: 149,
    sections: 3,
    pages: 1,
    description: "Una presencia clara para dar el primer paso.",
    features: [
      "Landing page de una sola página",
      "Hasta 3 secciones",
      "Diseño base personalizable",
      "Botón de WhatsApp",
      "Adaptación responsive",
      "SEO esencial",
      "Una ronda de revisión",
    ],
  },
  {
    id: "negocio",
    name: "Web Negocio",
    price: 299,
    sections: 5,
    pages: 1,
    featured: true,
    description: "Más espacio para presentar lo que haces.",
    features: [
      "Landing page de una sola página",
      "Hasta 5 secciones",
      "Diseño base personalizable",
      "Galería, WhatsApp y formulario",
      "SEO inicial y Search Console básico",
      "Hasta 2 rondas de revisión",
    ],
  },
  {
    id: "profesional",
    name: "Web Profesional",
    price: 599,
    sections: 7,
    pages: 5,
    description: "Una web más completa, a tu manera.",
    features: [
      "Hasta 5 páginas internas",
      "Hasta 7 secciones en total",
      "Diseño personalizado y rendimiento",
      "Galería, formulario y WhatsApp",
      "SEO inicial ampliado y analítica básica",
      "Hasta 3 rondas de revisión",
    ],
  },
];
export const CONDITIONS = [
  "Pago único por desarrollo. Dominio, hosting, mantenimiento y funcionalidades personalizadas se cotizan aparte.",
  "No incluyen ecommerce, panel administrable, integraciones personalizadas ni funcionalidades complejas.",
  "El SEO inicial no garantiza aparecer en los primeros resultados de Google.",
  "El cliente entrega los textos, imágenes y logotipo, con permiso para utilizarlos.",
  "El alcance y el plazo se confirman después de revisar tus necesidades y materiales.",
];
/** Preserve source plans for pricing, analytics and Spanish SEO; only copy is localized. */
export function getLocalizedPlans(): WebPlan[] {
  const copy = [
    {
      name: t("Web Emprendedor", "Starter Website", "Website für Einsteiger"),
      description: t("Una presencia clara para dar el primer paso.", "A clear online presence to get you started.", "Ein klarer Online-Auftritt für den ersten Schritt."),
      features: [
        t("Landing page de una sola página", "Single-page landing page", "Einseitige Landingpage"),
        t("Hasta 3 secciones", "Up to 3 sections", "Bis zu 3 Abschnitte"),
        t("Diseño base personalizable", "Customizable base design", "Anpassbares Basisdesign"),
        t("Botón de WhatsApp", "WhatsApp button", "WhatsApp-Schaltfläche"),
        t("Adaptación responsive", "Responsive layout", "Responsives Layout"),
        t("SEO esencial", "Essential SEO", "Grundlegendes SEO"),
        t("Una ronda de revisión", "One revision round", "Eine Überarbeitungsrunde"),
      ],
    },
    {
      name: t("Web Negocio", "Business Website", "Unternehmenswebsite"),
      description: t("Más espacio para presentar lo que haces.", "More space to present what you do.", "Mehr Platz, um Ihre Leistungen zu präsentieren."),
      features: [
        t("Landing page de una sola página", "Single-page landing page", "Einseitige Landingpage"),
        t("Hasta 5 secciones", "Up to 5 sections", "Bis zu 5 Abschnitte"),
        t("Diseño base personalizable", "Customizable base design", "Anpassbares Basisdesign"),
        t("Galería, WhatsApp y formulario", "Gallery, WhatsApp and contact form", "Galerie, WhatsApp und Kontaktformular"),
        t("SEO inicial y Search Console básico", "Initial SEO and basic Search Console setup", "Erstes SEO und grundlegende Search Console-Einrichtung"),
        t("Hasta 2 rondas de revisión", "Up to 2 revision rounds", "Bis zu 2 Überarbeitungsrunden"),
      ],
    },
    {
      name: t("Web Profesional", "Professional Website", "Professionelle Website"),
      description: t("Una web más completa, a tu manera.", "A more complete website, your way.", "Eine umfassendere Website nach Ihren Wünschen."),
      features: [
        t("Hasta 5 páginas internas", "Up to 5 internal pages", "Bis zu 5 Unterseiten"),
        t("Hasta 7 secciones en total", "Up to 7 sections in total", "Insgesamt bis zu 7 Abschnitte"),
        t("Diseño personalizado y rendimiento", "Custom design and performance", "Individuelles Design und Leistung"),
        t("Galería, formulario y WhatsApp", "Gallery, contact form and WhatsApp", "Galerie, Kontaktformular und WhatsApp"),
        t("SEO inicial ampliado y analítica básica", "Extended initial SEO and basic analytics", "Erweitertes initiales SEO und grundlegende Analysen"),
        t("Hasta 3 rondas de revisión", "Up to 3 revision rounds", "Bis zu 3 Überarbeitungsrunden"),
      ],
    },
  ];
  return PLANS.map((plan, index) => ({ ...plan, ...copy[index] }));
}

export function getLocalizedConditions() {
  return [
    t(CONDITIONS[0], "One-time development payment. Domain, hosting, maintenance and custom features are quoted separately.", "Einmalige Zahlung für die Entwicklung. Domain, Hosting, Wartung und individuelle Funktionen werden separat angeboten."),
    t(CONDITIONS[1], "E-commerce, admin panels, custom integrations and complex functionality are not included.", "E-Commerce, Verwaltungsoberflächen, individuelle Integrationen und komplexe Funktionen sind nicht enthalten."),
    t(CONDITIONS[2], "Initial SEO does not guarantee top rankings on Google.", "Initiales SEO garantiert keine Spitzenpositionen bei Google."),
    t(CONDITIONS[3], "The client supplies texts, images and a logo with permission to use them.", "Der Kunde stellt Texte, Bilder und Logo mit Nutzungsrechten bereit."),
    t(CONDITIONS[4], "Scope and timing are confirmed after reviewing your needs and materials.", "Umfang und Zeitplan werden nach Prüfung Ihrer Anforderungen und Materialien bestätigt."),
  ];
}

export const money = (amount: number) => `S/ ${amount.toLocaleString("es-PE")}`;
export const getPlan = (id: PlanId) => PLANS.find((plan) => plan.id === id)!;
/** Los extras nunca amplían automáticamente el alcance contratado. */
export function estimateQuote(id: PlanId, extras: number) {
  const plan = getPlan(id);
  if (
    !Number.isSafeInteger(extras) ||
    extras < 0 ||
    !Number.isSafeInteger(extras * EXTRA_SECTION_PRICE + plan.price)
  ) {
    throw new RangeError(
      "Indica una cantidad entera de secciones adicionales, desde cero.",
    );
  }
  return {
    plan,
    extras,
    extraCost: extras * EXTRA_SECTION_PRICE,
    total: plan.price + extras * EXTRA_SECTION_PRICE,
    requestedSections: plan.sections + extras,
    needsValidation: extras > 0,
  };
}
export function quoteMessage(
  id: PlanId,
  extras: number,
  domain: string,
  business: string,
) {
  const quote = estimateQuote(id, extras);
  const plan = getLocalizedPlans().find(p => p.id === id)!;
  const name = business.trim().slice(0, 80) || t("Por definir", "To be decided", "Noch offen");
  return [
    t("Hola BR Digital System, quiero consultar por una página web.", "Hello BR Digital System, I would like to enquire about a website.", "Hallo BR Digital System, ich möchte mich nach einer Website erkundigen."),
    t(`Negocio: ${name}`, `Business: ${name}`, `Unternehmen: ${name}`),
    t(`Plan ${plan.name}: ${money(quote.plan.price)}`, `Plan ${plan.name}: ${money(quote.plan.price)}`, `Paket ${plan.name}: ${money(quote.plan.price)}`),
    t(`Dominio: ${domain}`, `Domain: ${domain}`, `Domain: ${domain}`),
    t(`Secciones incluidas: hasta ${quote.plan.sections}. Páginas: hasta ${quote.plan.pages}.`, `Sections included: up to ${quote.plan.sections}. Pages: up to ${quote.plan.pages}.`, `Enthaltene Abschnitte: bis zu ${quote.plan.sections}. Seiten: bis zu ${quote.plan.pages}.`),
    t(`Secciones adicionales solicitadas: ${extras} × ${money(EXTRA_SECTION_PRICE)} = ${money(quote.extraCost)}`, `Requested additional sections: ${extras} × ${money(EXTRA_SECTION_PRICE)} = ${money(quote.extraCost)}`, `Gewünschte zusätzliche Abschnitte: ${extras} × ${money(EXTRA_SECTION_PRICE)} = ${money(quote.extraCost)}`),
    t(`Desarrollo estimado: ${money(quote.total)} (pago único).`, `Estimated development: ${money(quote.total)} (one-time payment).`, `Geschätzte Entwicklungskosten: ${money(quote.total)} (einmalig).`),
    ...(quote.needsValidation
      ? [t("La solicitud excede el límite de secciones del plan. Los extras y el alcance están sujetos a validación comercial.", "This request exceeds the plan’s section limit. Extras and scope are subject to commercial confirmation.", "Die Anfrage überschreitet die im Paket enthaltene Anzahl an Abschnitten. Zusatzleistungen und Umfang müssen kaufmännisch bestätigt werden.")]
      : []),
    t("Dominio, hosting y mantenimiento por separado. Quiero confirmar alcance, presupuesto y plazo.", "Domain, hosting and maintenance are separate. I would like to confirm scope, budget and timing.", "Domain, Hosting und Wartung werden separat berechnet. Ich möchte Umfang, Budget und Zeitplan klären."),
  ].join("\n");
}
