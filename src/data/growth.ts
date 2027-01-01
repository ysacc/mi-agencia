import { t, localePath } from "../lib/i18n.ts";
export const projectCases = [
  {name: "LimpiaGo", kind: "hogar", category: "SERVICIOS A DOMICILIO · PROYECTO PROPIO", description: "Limpieza a domicilio por horas, cotización online y cobertura por distritos. Una experiencia en español, inglés y alemán para coordinar cada servicio.", detail: "/casos/hogar-en-calma", url: "https://limpiago.lat/", domain: "limpiago.lat", label: "Limpieza a domicilio", headline: "Más tiempo para ti.", tags: ["Servicios", "Zonas", "Consulta de visita"]},
  {name: "Rusbe Nails", kind: "rusbe", category: "BELLEZA · SITIO PUBLICADO", description: "Catálogo de técnicas y tarifas base, galería, ubicaciones y acceso al canal de consultas por WhatsApp.", detail: "/casos/rusbe-nails", url: "https://rusbe-nails.vercel.app/", domain: "rusbe-nails.vercel.app", label: "Nail art studio", headline: "Uñas que hablan de ti.", tags: ["Servicios", "Galería", "Consultar cita"]},
  {name: "NexoDistrito", kind: "nexo", category: "PORTAL DIGITAL · PROYECTO PROPIO", description: "Portada que reúne juegos, anime, manga, noticias y guías con navegación entre las áreas publicadas del ecosistema.", detail: "/casos/nexodistrito", url: "https://nexodistrito.lat/", domain: "nexodistrito.lat", label: "Hub de contenidos", headline: "Explora NexoDistrito.", tags: ["Juegos", "Noticias", "WikiGames"]},
] as const;

export const quickOffers = [
  {name: "Figma → React / Next.js", service: "Implementación Figma / React", description: "Para agencias y diseñadores con un archivo listo. Implementamos una página, un componente o un bloque de correcciones con revisión por entregable.", brief: "Comparte el enlace de Figma y las vistas que necesitas implementar.", detail: "/desarrollo-figma-react"},
  {name: "Landing de captación", service: "Página web o landing", description: "Para empresas que necesitan presentar su oferta, explicar sus servicios y recibir consultas desde su web.", brief: "Comparte tu negocio, la oferta y el canal de contacto.", detail: "/web-para-negocios"},
  {name: "Sistemas y automatización", service: "Sistema a medida / automatización", description: "Para negocios que necesitan ordenar pedidos, reservas o tareas repetitivas. Revisamos el proceso y definimos un primer módulo útil.", brief: "Comparte qué tarea haces hoy, las herramientas que utilizas y qué deseas mejorar.", detail: "/sistemas-a-medida"},
] as const;

export const sectorLinks = [
  ["Restaurantes y cafeterías", "Carta digital móvil, QR y consultas.", "/carta-digital-restaurantes"],
  ["Pastelerías", "Catálogos, pedidos especiales y condiciones.", "/web-para-pastelerias"],
  ["Salones y estudios de belleza", "Tratamientos, tarifa base y consultas de cita.", "/web-para-salones-de-belleza"],
  ["Servicios a domicilio y reservas", "Zonas reales, servicios y coordinación.", "/web-para-servicios-y-reservas"],
  ["Inmobiliarias", "Fichas de propiedades y consultas con contexto.", "/web-para-inmobiliarias"],
] as const;

/** Localized offering and portfolio copy; original paths and external sites remain authoritative. */
export const getLocalizedProjectCases = () => {
  const copy = [
    {
      category: t(projectCases[0].category, "HOME SERVICES · OWN PROJECT", "HAUSDIENSTLEISTUNGEN · EIGENES PROJEKT"),
      description: t(projectCases[0].description, "Home cleaning by the hour, online quotations and coverage by district. A website in Spanish, English and German to coordinate each service.", "Stundenweise Haushaltsreinigung, Online-Angebote und Einsatzgebiete nach Stadtteil. Eine Website auf Spanisch, Englisch und Deutsch zur Koordination der Dienstleistungen."),
      label: t(projectCases[0].label, "Home cleaning", "Haushaltsreinigung"),
      headline: t(projectCases[0].headline, "More time for you.", "Mehr Zeit für Sie."),
      tags: [t("Servicios", "Services", "Leistungen"), t("Zonas", "Service areas", "Einsatzgebiete"), t("Consulta de visita", "Visit enquiry", "Termin anfragen")],
    },
    {
      category: t(projectCases[1].category, "BEAUTY · LIVE WEBSITE", "BEAUTY · VERÖFFENTLICHTE WEBSITE"),
      description: t(projectCases[1].description, "Catalogue of techniques and starting prices, gallery, locations and access to enquiries via WhatsApp.", "Katalog der Techniken und Einstiegspreise, Galerie, Standorte und Anfragen über WhatsApp."),
      label: projectCases[1].label,
      headline: t(projectCases[1].headline, "Nails that speak for you.", "Nägel, die zu Ihnen passen."),
      tags: [t("Servicios", "Services", "Leistungen"), t("Galería", "Gallery", "Galerie"), t("Consultar cita", "Appointment enquiry", "Termin anfragen")],
    },
    {
      category: t(projectCases[2].category, "DIGITAL PORTAL · OWN PROJECT", "DIGITALES PORTAL · EIGENES PROJEKT"),
      description: t(projectCases[2].description, "Homepage bringing together games, anime, manga, news and guides with navigation across the published parts of the ecosystem.", "Startseite mit Spielen, Anime, Manga, Nachrichten und Anleitungen sowie Navigation durch die veröffentlichten Bereiche des Ökosystems."),
      label: t(projectCases[2].label, "Content hub", "Content-Portal"),
      headline: t(projectCases[2].headline, "Explore NexoDistrito.", "Entdecken Sie NexoDistrito."),
      tags: [t("Juegos", "Games", "Spiele"), t("Noticias", "News", "Nachrichten"), "WikiGames"],
    },
  ];
  return projectCases.map((project, index) => ({ ...project, ...copy[index], detail: localePath(project.detail) }));
};

export const getLocalizedQuickOffers = () => {
  const copy = [
    {
      name: quickOffers[0].name,
      description: t(quickOffers[0].description, "For agencies and designers with a ready-to-use file. We implement a page, component or set of fixes with review of each deliverable.", "Für Agenturen und Designer mit einer fertigen Datei. Wir setzen eine Seite, eine Komponente oder mehrere Korrekturen um, mit Prüfung pro Lieferumfang."),
      brief: t(quickOffers[0].brief, "Share your Figma link and the screens you need implemented.", "Teilen Sie den Figma-Link und die Ansichten, die umgesetzt werden sollen."),
    },
    {
      name: t(quickOffers[1].name, "Lead generation landing page", "Landingpage zur Kundengewinnung"),
      description: t(quickOffers[1].description, "For companies that need to present their offer, explain services and receive enquiries through their website.", "Für Unternehmen, die ihr Angebot präsentieren, ihre Leistungen erklären und Anfragen über ihre Website erhalten möchten."),
      brief: t(quickOffers[1].brief, "Tell us about your business, the offer and your contact channel.", "Beschreiben Sie Ihr Unternehmen, Ihr Angebot und Ihren Kontaktkanal."),
    },
    {
      name: t(quickOffers[2].name, "Systems and automation", "Systeme und Automatisierung"),
      description: t(quickOffers[2].description, "For businesses that need to organize orders, reservations or repetitive tasks. We review the process and define a useful first module.", "Für Unternehmen, die Bestellungen, Reservierungen oder wiederkehrende Aufgaben organisieren müssen. Wir prüfen den Ablauf und definieren ein nützliches erstes Modul."),
      brief: t(quickOffers[2].brief, "Tell us which task you perform today, the tools you use and what you hope to improve.", "Erzählen Sie uns, welche Aufgabe Sie heute erledigen, welche Tools Sie nutzen und was Sie verbessern möchten."),
    },
  ];
  return quickOffers.map((offer,index) => ({...offer, ...copy[index], detail: localePath(offer.detail)}));
};

export const getLocalizedSectorLinks = () => {
  const en = [
    ["Restaurants and cafés", "Mobile digital menu, QR and enquiries."],
    ["Bakeries and cake shops", "Catalogues, special orders and terms."],
    ["Beauty salons and studios", "Treatments, starting prices and appointments."],
    ["Home services and bookings", "Actual service areas, services and coordination."],
    ["Real estate", "Property listings and enquiries with context."],
  ];
  const de = [
    ["Restaurants und Cafés", "Mobile digitale Speisekarte, QR-Code und Anfragen."],
    ["Konditoreien und Bäckereien", "Kataloge, Sonderbestellungen und Bedingungen."],
    ["Beauty-Salons und Studios", "Behandlungen, Grundpreise und Terminanfragen."],
    ["Hausdienstleistungen und Buchungen", "Tatsächliche Einsatzgebiete, Leistungen und Koordination."],
    ["Immobilien", "Immobilienexposés und Anfragen mit Kontext."],
  ];
  return sectorLinks.map(([title,desc,url],index) => [t(title,en[index][0],de[index][0]),t(desc,en[index][1],de[index][1]),localePath(url)] as const);
};
