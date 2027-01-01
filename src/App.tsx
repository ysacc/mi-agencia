import { t, lang, localePath, demoPath } from "./lib/i18n";
import { useEffect, useState } from "react";
import "./App.css";
import "@fontsource-variable/manrope/index.css";
import "./Premium.css";
import { PLANS, getLocalizedPlans, getLocalizedConditions, money } from "./data/plans";
import type { PlanId } from "./data/plans";
import { getLocalizedWebFaq } from "./data/webFaq";
import {
  BRAND,
  CONTACT_EMAIL,
  SOCIAL_LINKS,
  WHATSAPP_DISPLAY,
} from "./lib/site";
import { captureUtm } from "./lib/utm";
import { trackPageView, trackPrimaryCta } from "./lib/analytics";
import WebQuote from "./components/WebQuote";
import LeadQuote from "./components/LeadQuote";
import CommercialVideos from "./components/CommercialVideos";
import { WebNav, WhatsAppLink } from "./components/WebUi";
import { PremiumVisual, CaseVisual, ProjectCaseVisual, TechRibbon } from "./components/PremiumVisual";
import { ArrowUpRight, Globe, ShoppingBag, Workflow, PenTool, Utensils, CalendarDays } from "lucide-react";
import { getLocalizedProjectCases, getLocalizedQuickOffers, getLocalizedSectorLinks } from "./data/growth";

export default function App() {
const benefits = [
  [
    "01",
    t("Que te encuentren y te conozcan", "Make it easy to find and know you", "Damit man Sie findet und kennenlernt"),
    t("Reúne tu información, servicios y contacto en un solo lugar. Comparte tu enlace donde estén tus clientes.", "Put your information, services and contact details in one place. Share your link wherever your customers are.", "Bündeln Sie Informationen, Leistungen und Kontakt an einem Ort. Teilen Sie Ihren Link dort, wo Ihre Kunden sind."),
  ],
  [
    "02",
    t("Una buena primera impresión", "A strong first impression", "Ein überzeugender erster Eindruck"),
    t("Presenta tu negocio con un diseño ordenado, legible y adaptado a celulares, tablets y computadoras.", "Showcase your business with a clear, readable design for phones, tablets and computers.", "Präsentieren Sie Ihr Unternehmen mit einem klaren, gut lesbaren Design für Smartphones, Tablets und Computer."),
  ],
  [
    "03",
    t("De la visita a la conversación", "From visit to conversation", "Vom Besuch zum Gespräch"),
    t("Dale a tus visitantes un camino claro para hacerte una consulta por WhatsApp. Sin vueltas.", "Give visitors a straightforward way to contact you via WhatsApp.", "Geben Sie Besuchern einen einfachen Weg zur Anfrage über WhatsApp."),
  ],
];
const steps = [
  [
    t("Cuéntanos tu idea", "Tell us your idea", "Erzählen Sie uns von Ihrer Idee"),
    t("Elige un plan y conversemos por WhatsApp sobre tu negocio.", "Choose a plan and let's discuss your business on WhatsApp.", "Wählen Sie ein Paket und sprechen Sie mit uns über Ihr Unternehmen per WhatsApp."),
  ],
  [
    t("Definimos el alcance", "Define the scope", "Wir definieren den Umfang"),
    t("Revisamos lo que necesitas y acordamos presupuesto, condiciones y plazo.", "We review your needs and agree on budget, terms and timeline.", "Wir prüfen Ihren Bedarf und vereinbaren Budget, Bedingungen und Zeitrahmen."),
  ],
  [
    t("Creamos y revisamos", "Create and review", "Wir gestalten und überarbeiten"),
    t("Nos entregas tus materiales. Diseñamos y ajustamos en las rondas de tu plan.", "You provide your materials. We design and refine in the review rounds included in your plan.", "Sie liefern Ihre Materialien. Wir gestalten und überarbeiten in den vorgesehenen Korrekturrunden."),
  ],
  [
    t("Publicamos tu web", "Launch your website", "Wir veröffentlichen Ihre Website"),
    t("Con tu aprobación y el dominio y hosting listos, coordinamos la publicación.", "With your approval and domain and hosting ready, we coordinate the launch.", "Nach Ihrer Freigabe und mit bereitstehender Domain und Hosting koordinieren wir den Start."),
  ],
];


  const projectCases = getLocalizedProjectCases();
  const quickOffers = getLocalizedQuickOffers();
  const sectorLinks = getLocalizedSectorLinks();
  const plans = getLocalizedPlans();
  const conditions = getLocalizedConditions();
  const webFaq = getLocalizedWebFaq();
  const [plan, setPlan] = useState<PlanId>("negocio");
  useEffect(() => {
    captureUtm();
    trackPageView({ page: window.location.pathname, title: document.title });
  }, []);
  function selectPlan(id: PlanId) {
    setPlan(id);
    document.getElementById("cotizador")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
    document
      .querySelector<HTMLSelectElement>("#cotizador select")
      ?.focus({ preventScroll: true });
  }
  return (
    <div className="web-root">
      <a className="skip-link" href="#contenido">
        {t("Saltar al contenido", "Skip to content", "Zum Inhalt springen")}
      </a>
      <WebNav />
      <main id="contenido" tabIndex={-1}>
        <section id="inicio" className="hero-section">
          <div className="hero-grid wrap">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="status-dot" /> {t("PÁGINAS WEB PARA NEGOCIOS EN PERÚ", "WEBSITES FOR BUSINESSES IN PERU", "WEBSITES FÜR UNTERNEHMEN IN PERU")}
              </p>
              <h1>
                {t("Diseño que conecta.", "Design that connects.", "Design, das verbindet.")} <span>{t("Tecnología que impulsa.", "Technology that moves you forward.", "Technologie, die Sie voranbringt.")}</span>
              </h1>
              <p className="hero-description">
                {t("Agencia de diseño y desarrollo web en Perú. Creamos interfaces, tiendas y sistemas a medida para que tu marca destaque y convierta visitas en oportunidades.", "Web design and development agency in Peru. We build interfaces, stores and custom systems to help your brand stand out and turn visits into opportunities.", "Agentur für Webdesign und Webentwicklung in Peru. Wir entwickeln Oberflächen, Shops und individuelle Systeme, damit Ihre Marke auffällt und aus Besuchen Chancen werden.")}
              </p>
              <p className="hero-price">
                {t("Planes web desde", "Website plans from", "Website-Pakete ab")} <strong>{money(PLANS[0].price)}</strong>
                <span>{t("Pago único por desarrollo", "One-time development fee", "Einmalige Entwicklungskosten")}</span>
              </p>
              <div className="hero-actions">
                <a className="button primary" href="#cotizar-proyecto" onClick={() => trackPrimaryCta({page:localePath("/"), location:"hero", label:t("Solicitar cotización", "Request a quote", "Angebot anfragen")})}>
                  {t("Solicitar cotización", "Request a quote", "Angebot anfragen")} <span aria-hidden="true">↗</span>
                </a>
                <WhatsAppLink className="text-link" location="hero" message={t("Hola BR Digital System, quisiera información y una cotización para mi negocio.", "Hello BR Digital System, I would like information and a quote for my business.", "Hallo BR Digital System, ich hätte gern Informationen und ein Angebot für mein Unternehmen.")}>{t("Hablar por WhatsApp ↗", "Chat on WhatsApp ↗", "Über WhatsApp sprechen ↗")}</WhatsAppLink>
                <a className="text-link" href="#casos">
                  {t("Ver proyectos reales", "See real projects", "Echte Projekte ansehen")} <span aria-hidden="true">→</span>
                </a>
              </div>
              <p className="hero-footnote">
                {t("Dominio, hosting y mantenimiento se cotizan por separado.", "Domain, hosting and maintenance are quoted separately.", "Domain, Hosting und Wartung werden separat angeboten.")}
              </p>
            </div>
            <div className="hero-visual">
              <PremiumVisual />
            </div>
          </div>
          <div className="hero-strip wrap">
            <TechRibbon />
          </div>
        </section>
        <section id="ofertas" className="web-section growth-offers">
          <div className="wrap">
            <div className="section-heading"><div><p className="eyebrow">{t("EMPIEZA POR UN ENTREGABLE", "START WITH ONE DELIVERABLE", "MIT EINER KONKRETEN LEISTUNG STARTEN")}</p><h2>{t("Elige por dónde comenzar.", "Choose where to start.", "Wählen Sie Ihren Einstieg.")}</h2></div><p>{t("Propuestas por alcance, sin comprometer funciones, plazos ni precio antes de revisar lo que necesitas.", "Scope-based proposals. Features, deadlines and prices are agreed only after reviewing your needs.", "Angebote nach Leistungsumfang. Funktionen, Fristen und Preise werden erst nach Bedarfsprüfung vereinbart.")}</p></div>
            <div className="growth-offer-grid">{quickOffers.map((offer,index)=>{const Icon=[PenTool,Globe,Workflow][index];return <article className="growth-offer" key={offer.name}><span className="growth-icon"><Icon size={25}/></span><h3>{offer.name}</h3><p>{offer.description}</p><p className="growth-brief">{offer.brief}</p><WhatsAppLink className="button primary full" location="oferta_rapida" service={offer.service} message={t(`Hola BR Digital System, quiero cotizar: ${offer.name}. Me gustaría revisar el alcance y presupuesto de mi proyecto.`, `Hello BR Digital System, I would like a quote for ${offer.name}. Please review the project scope and budget with me.`, `Hallo BR Digital System, ich bitte um ein Angebot für ${offer.name}. Ich möchte Projektumfang und Budget besprechen.`)} >{t("Cotizar por WhatsApp ↗", "Request a quote on WhatsApp ↗", "Angebot per WhatsApp anfragen ↗")}</WhatsAppLink><a className="text-link" href={offer.detail}>{t("Ver alcance ↗", "View scope ↗", "Leistungsumfang ansehen ↗")}</a></article>})}</div>
          </div>
        </section>
        <section id="casos" className="web-section case-section">
          <div className="wrap">
            <div className="section-heading">
              <div><p className="eyebrow">{t("PROYECTOS REALES · NO DEMOSTRACIONES", "REAL PROJECTS · NOT DEMOS", "ECHTE PROJEKTE · KEINE DEMOS")}</p><h2>{t("Nuestro trabajo, en el mundo real.", "Our work in the real world.", "Unsere Arbeit in der Praxis.")}</h2></div>
              <p>{t("Proyectos publicados, propios y de negocios reales. Explora cómo convertimos necesidades de negocio en experiencias digitales reales.", "Published projects, both our own and those of real businesses. See how we turn business needs into real digital experiences.", "Veröffentlichte eigene Projekte und Projekte realer Unternehmen. Entdecken Sie, wie wir Geschäftsanforderungen in digitale Erlebnisse verwandeln.")}</p>
            </div>
            <div className="case-grid">
              <article className="case-card">
                <CaseVisual kind="miel" />
                <div className="case-copy"><span className="tiny-label">{t("COMERCIO DIGITAL · PASTELERÍA FAMILIAR", "DIGITAL COMMERCE · FAMILY BAKERY", "DIGITALER HANDEL · FAMILIENKONDITOREI")}</span><h3>Miel y Vainilla</h3><p>{t("Catálogo por categorías, opciones de presentación, venta por mayor y consultas por WhatsApp. La solución organiza el camino del producto al pedido.", "Categorised catalogue, presentation options, wholesale and WhatsApp enquiries. The solution organises the journey from product to order.", "Kategorisierter Katalog, Produktvarianten, Großhandel und WhatsApp-Anfragen. Die Lösung strukturiert den Weg vom Produkt zur Bestellung.")}</p><div className="case-actions"><a className="text-link" href={localePath("/casos/miel-y-vainilla")}>{t("Ver caso ↗", "View case ↗", "Projekt ansehen ↗")}</a><a className="text-link" href="https://mielyvainilla.lat/" target="_blank" rel="noopener noreferrer">{t("Visitar web ↗", "Visit website ↗", "Website besuchen ↗")}</a></div></div>
              </article>
              <article className="case-card">
                <CaseVisual kind="academy" />
                <div className="case-copy"><span className="tiny-label">{t("CAPTACIÓN · PROYECTO EDUCATIVO PROPIO", "ENQUIRIES · OWN EDUCATION PROJECT", "ANFRAGEN · EIGENES BILDUNGSPROJEKT")}</span><h3>Ysacc Roncal Academy</h3><p>{t("Oferta de formación organizada por programa, temario detallado, metodología y solicitud de información. Una ruta clara desde el interés hasta el contacto.", "Training programmes with detailed curricula, methodology and information requests. A clear path from interest to contact.", "Bildungsangebote nach Programmen mit detaillierten Lehrplänen, Methodik und Informationsanfragen. Ein klarer Weg vom Interesse zum Kontakt.")}</p><div className="case-actions"><a className="text-link" href={localePath("/casos/academy")}>{t("Ver caso ↗", "View case ↗", "Projekt ansehen ↗")}</a><a className="text-link" href="https://academy.ysaccroncal.dev/" target="_blank" rel="noopener noreferrer">{t("Visitar web ↗", "Visit website ↗", "Website besuchen ↗")}</a></div></div>
              </article>
              {projectCases.map(project => <article className="case-card" key={project.kind}>
                <ProjectCaseVisual project={project} />
                <div className="case-copy"><span className="tiny-label">{project.category}</span><h3>{project.name}</h3><p>{project.description}</p><div className="case-actions"><a className="text-link" href={project.detail}>{t("Ver caso ↗", "View case ↗", "Projekt ansehen ↗")}</a><a className="text-link" href={project.url} target="_blank" rel="noopener noreferrer">{t("Visitar web ↗", "Visit website ↗", "Website besuchen ↗")}</a></div></div>
              </article>)}
            </div>
            <a className="button primary" href="#cotizar-proyecto">{t("Quiero una solución para mi negocio ↗", "I want a solution for my business ↗", "Ich suche eine Lösung für mein Unternehmen ↗")}</a>
          </div>
        </section>
        <CommercialVideos />
        <section id="servicios" className="web-section benefits-section">
          <div className="wrap">
            <p className="eyebrow">{t("SERVICIOS PARA CRECER", "SERVICES FOR GROWTH", "LEISTUNGEN FÜR WACHSTUM")}</p>
            <h2>{t("Tu negocio merece más clientes, no solo una página web.", "Your business deserves more customers, not just a website.", "Ihr Unternehmen verdient mehr Kunden, nicht nur eine Website.")}</h2>
            <p>
              {t("En BR Digital System creamos páginas web profesionales, optimizamos tu presencia en Google y desarrollamos campañas de marketing para impulsar tu negocio.", "At BR Digital System we create professional websites, optimise your Google presence and develop marketing campaigns for your business.", "BR Digital System erstellt professionelle Websites, optimiert Ihre Präsenz bei Google und entwickelt Marketingkampagnen für Ihr Unternehmen.")}
            </p>
            <div className="benefit-grid">
              {[
                [
                  t("Desarrollo web", "Web development", "Webentwicklung"),
                  t("Páginas web modernas, rápidas, adaptadas a celulares y enfocadas en convertir visitantes en clientes.", "Modern, fast, mobile-friendly websites focused on turning visitors into customers.", "Moderne, schnelle, mobiloptimierte Websites mit Fokus auf die Kundengewinnung."),
                ],
                [
                  t("Posicionamiento SEO", "Search engine optimisation", "Suchmaschinenoptimierung"),
                  t("Optimizamos tu página para mejorar su visibilidad en Google y facilitar que potenciales clientes encuentren tu negocio. El SEO inicial no garantiza aparecer en los primeros resultados.", "We optimise your site so potential customers can find your business on Google. Initial SEO does not guarantee top search rankings.", "Wir optimieren Ihre Website, damit potenzielle Kunden Ihr Unternehmen bei Google finden. Initiales SEO garantiert keine Spitzenplatzierung."),
                ],
                [
                  t("Marketing digital", "Digital marketing", "Digitales Marketing"),
                  t("Creamos contenido y campañas para Facebook, Instagram y TikTok, ayudando a las empresas a llegar a más personas y generar oportunidades de venta. La gestión de anuncios es un servicio adicional y la inversión publicitaria no está incluida.", "We create content and campaigns for Facebook, Instagram and TikTok to help businesses reach more people and generate sales opportunities. Ad management is an additional service and advertising spend is not included.", "Wir erstellen Inhalte und Kampagnen für Facebook, Instagram und TikTok, damit Unternehmen mehr Menschen erreichen und Verkaufschancen schaffen. Anzeigenverwaltung ist eine Zusatzleistung; Werbebudget ist nicht enthalten."),
                ],
              ].map(([title, text], i) => (
                <article key={title}>
                  <span className="benefit-number">0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="soluciones" className="web-section service-discovery" aria-labelledby="solutions-title">
          <div className="wrap">
            <p className="eyebrow">{t("SOLUCIONES SEGÚN TU NECESIDAD", "SOLUTIONS FOR YOUR NEEDS", "LÖSUNGEN FÜR IHREN BEDARF")}</p>
            <h2 id="solutions-title">{t("Encuentra el servicio que encaja con tu negocio.", "Find the service that fits your business.", "Finden Sie die passende Leistung für Ihr Unternehmen.")}</h2>
            <div className="service-grid">
              {[
                [t("Página web para negocios", "Business websites", "Websites für Unternehmen"), t("Servicios, horarios, confianza y contacto.", "Services, opening hours, trust and contact.", "Leistungen, Öffnungszeiten, Vertrauen und Kontakt."), "/web-para-negocios"],
                [t("Tienda online", "Online store", "Online-Shop"), t("Catálogo, pedidos y gestión de productos.", "Catalogue, orders and product management.", "Katalog, Bestellungen und Produktverwaltung."), "/tienda-online"],
                [t("Sistemas a medida", "Custom software", "Individuelle Software"), t("Automatiza tareas, integra datos y centraliza procesos.", "Automate tasks, integrate data and centralise processes.", "Automatisieren Sie Aufgaben, integrieren Sie Daten und bündeln Sie Prozesse."), "/sistemas-a-medida"],
                [t("Figma a React / Next.js", "Figma to React / Next.js", "Figma zu React / Next.js"), t("Apoyo de desarrollo para agencias y diseñadores.", "Development support for agencies and designers.", "Entwicklungsunterstützung für Agenturen und Designer."), "/desarrollo-figma-react"],
                [t("Carta digital para restaurantes", "Digital menus for restaurants", "Digitale Speisekarten für Restaurants"), t("Carta móvil, categorías y consulta sin PDF.", "Mobile menu, categories and enquiries without PDFs.", "Mobiloptimierte Speisekarte, Kategorien und Anfragen ohne PDF."), "/carta-digital-restaurantes"],
                [t("Web para reservas y servicios", "Service and booking websites", "Websites für Dienstleistungen und Termine"), t("Presenta zonas, disponibilidad y solicita cotización.", "Show service areas, availability and quote requests.", "Zeigen Sie Einsatzgebiete, Verfügbarkeit und Angebotsanfragen."), "/web-para-servicios-y-reservas"],
              ].map(([title, desc, url], index) => { const Icon = [Globe, ShoppingBag, Workflow, PenTool, Utensils, CalendarDays][index]; return <a className="service-tile" href={localePath(url)} key={url}><div className="service-tile-top"><span className="service-tile-icon"><Icon size={25}/></span><ArrowUpRight size={19}/></div><strong>{title}</strong><p>{desc}</p><span className="tile-caption">{t("Explorar solución", "Explore solution", "Lösung entdecken")}</span></a>; })}
            </div>
          </div>
        </section>
        <section id="sectores" className="web-section growth-sectors">
          <div className="wrap">
            <div className="section-heading"><div><p className="eyebrow">{t("SOLUCIONES POR SECTOR", "INDUSTRY SOLUTIONS", "BRANCHENLÖSUNGEN")}</p><h2>{t("Una web que entiende tu día a día.", "A website that understands your day-to-day business.", "Eine Website, die Ihren Arbeitsalltag versteht.")}</h2></div><p>{t("Descubre qué información, funcionalidades y pasos de cotización necesita tu tipo de negocio.", "Discover the information, features and quote process your business needs.", "Entdecken Sie, welche Informationen, Funktionen und Angebotsschritte Ihre Branche braucht.")}</p></div>
            <div className="sector-grid">{sectorLinks.map(([title,desc,url])=><a href={url} className="sector-link" key={url}><div><strong>{title}</strong><span>{desc}</span></div><ArrowUpRight size={21}/></a>)}</div>
          </div>
        </section>
        <section id="planes" className="web-section">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{t("UNA INVERSIÓN CLARA", "A CLEAR INVESTMENT", "EINE TRANSPARENTE INVESTITION")}</p>
                <h2>{t("Una web para cada etapa.", "A website for every stage.", "Eine Website für jede Phase.")}</h2>
              </div>
              <p>
                {t("Empieza con lo que necesitas hoy.", "Start with what you need today.", "Beginnen Sie mit dem, was Sie heute benötigen.")}
                <br />
                {t("Conoce qué incluye cada plan antes de elegir.", "See what each plan includes before choosing.", "Prüfen Sie vor der Auswahl, was jedes Paket beinhaltet.")}
              </p>
            </div>
            <div className="plan-grid">
              {plans.map((p, i) => (
                <article
                  className={`plan-card ${p.featured ? "featured" : ""}`}
                  key={p.id}
                >
                  {p.featured && (
                    <span className="plan-badge">
                      {t("PARA DAR EL SIGUIENTE PASO", "TAKE THE NEXT STEP", "FÜR DEN NÄCHSTEN SCHRITT")}
                    </span>
                  )}
                  <div className="plan-top">
                    <span className="plan-index">0{i + 1}</span>
                    <h3>{p.name}</h3>
                    <p>{p.description}</p>
                  </div>
                  <p className="plan-price">
                    {money(p.price)}
                    <small>{t("Pago único por desarrollo", "One-time development fee", "Einmalige Entwicklungskosten")}</small>
                  </p>
                  <button
                    className={`button full ${p.featured ? "primary" : "outline"}`}
                    type="button"
                    onClick={() => selectPlan(p.id)}
                  >
                    {t("Elegir", "Choose", "Wählen")} {p.name} <span aria-hidden="true">↗</span>
                  </button>
                  <p className="includes-label">{t("LO QUE INCLUYE", "WHAT'S INCLUDED", "ENTHALTENE LEISTUNGEN")}</p>
                  <ul className="feature-list">
                    {p.features.map((f) => (
                      <li key={f}>
                        <span aria-hidden="true">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <aside
              className="conditions"
              aria-label={t("Condiciones de los planes", "Plan conditions", "Paketbedingungen")}
            >
              <strong>{t("Antes de elegir, ten en cuenta", "Before choosing, please note", "Bitte beachten Sie vor der Auswahl")}</strong>
              <ul>
                {conditions.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </aside>
          </div>
        </section>
        {[
          {
            id: "marketing",
            title: t("Marketing mensual para tu negocio.", "Monthly marketing for your business.", "Monatliches Marketing für Ihr Unternehmen."),
            eyebrow: t("PRESENCIA EN REDES SOCIALES", "SOCIAL MEDIA PRESENCE", "SOCIAL-MEDIA-PRÄSENZ"),
            note: t("Los reels se elaboran con material proporcionado por el cliente o recursos gráficos acordados. La inversión publicitaria se paga por separado. La gestión de anuncios es adicional a los planes Presencia y Crecimiento; Impulso incluye la gestión de una campaña.", "Reels use customer-provided material or agreed graphic resources. Advertising spend is separate. Ad management is additional for Presence and Growth plans; Boost includes management of one campaign.", "Reels basieren auf Kundenmaterial oder vereinbarten Grafikressourcen. Werbebudget wird separat bezahlt. Anzeigenverwaltung ist in den Paketen Präsenz und Wachstum zusätzlich; Impuls beinhaltet die Verwaltung einer Kampagne."),
            plans: [
              {
                name: t("Presencia", "Presence", "Präsenz"),
                price: 149,
                features: [
                  t("4 publicaciones", "4 posts", "4 Beiträge"),
                  t("Textos y calendario básico", "Copy and basic calendar", "Texte und einfacher Redaktionsplan"),
                  t("Facebook e Instagram", "Facebook and Instagram", "Facebook und Instagram"),
                ],
              },
              {
                name: t("Crecimiento", "Growth", "Wachstum"),
                price: 299,
                features: [
                  t("8 publicaciones", "8 posts", "8 Beiträge"),
                  t("2 reels sencillos", "2 simple reels", "2 einfache Reels"),
                  t("Adaptación a Facebook, Instagram y TikTok", "Adapted for Facebook, Instagram and TikTok", "Anpassung für Facebook, Instagram und TikTok"),
                ],
              },
              {
                name: t("Impulso", "Boost", "Impuls"),
                price: 499,
                features: [
                  t("12 publicaciones y 4 reels", "12 posts and 4 reels", "12 Beiträge und 4 Reels"),
                  t("Programación de contenido", "Content scheduling", "Inhaltsplanung"),
                  t("Gestión de una campaña", "Management of one campaign", "Verwaltung einer Kampagne"),
                  t("Reporte mensual", "Monthly report", "Monatsbericht"),
                ],
              },
            ],
          },
          {
            id: "combos",
            title: t("Tu web y tu primer mes de marketing.", "Your website and first month of marketing.", "Ihre Website und der erste Marketingmonat."),
            eyebrow: t("COMBOS COMERCIALES", "WEBSITE AND MARKETING PACKAGES", "WEBSITE- UND MARKETINGPAKETE"),
            note: t("Los precios de los combos corresponden al desarrollo web más el primer mes de marketing. No existe renovación automática del desarrollo web. Después, el marketing es opcional. Dominio, hosting y funcionalidades personalizadas se cotizan aparte; la inversión publicitaria se paga por separado.", "Package prices cover web development plus the first month of marketing. Web development does not renew automatically. Afterwards, marketing is optional. Domain, hosting and custom features are quoted separately; advertising spend is paid separately.", "Paketpreise decken Webentwicklung und den ersten Marketingmonat ab. Webentwicklung verlängert sich nicht automatisch. Danach ist Marketing optional. Domain, Hosting und individuelle Funktionen werden separat angeboten; Werbebudget wird separat bezahlt."),
            plans: [
              {
                name: t("Combo Emprende", "Starter Bundle", "Starter-Paket"),
                price: 249,
                features: [
                  t("Web Emprendedor", "Starter Website", "Starter-Website"),
                  t("SEO esencial", "Essential SEO", "Grundlegendes SEO"),
                  t("Primer mes de Plan Presencia", "First month of Presence plan", "Erster Monat des Präsenzpakets"),
                  t("Después, marketing opcional desde S/ 149/mes", "Then optional marketing from S/ 149/month", "Danach optionales Marketing ab S/ 149/Monat"),
                ],
              },
              {
                name: t("Combo Crece Digital", "Digital Growth Bundle", "Digitales Wachstumspaket"),
                price: 499,
                features: [
                  t("Web Negocio", "Business Website", "Business-Website"),
                  t("SEO inicial", "Initial SEO", "Initiales SEO"),
                  t("Primer mes de Plan Crecimiento", "First month of Growth plan", "Erster Monat des Wachstumspakets"),
                  t("Después, marketing opcional a S/ 299/mes", "Then optional marketing at S/ 299/month", "Danach optionales Marketing für S/ 299/Monat"),
                ],
              },
              {
                name: t("Combo Marca Pro", "Pro Brand Bundle", "Pro-Markenpaket"),
                price: 899,
                features: [
                  t("Web Profesional", "Professional Website", "Professionelle Website"),
                  t("SEO inicial ampliado", "Extended initial SEO", "Erweitertes initiales SEO"),
                  t("Primer mes de Plan Impulso", "First month of Boost plan", "Erster Monat des Impulspakets"),
                  t("Después, marketing opcional a S/ 499/mes", "Then optional marketing at S/ 499/month", "Danach optionales Marketing für S/ 499/Monat"),
                ],
              },
            ],
          },
        ].map((group) => (
          <section id={group.id} className="web-section" key={group.id}>
            <div className="wrap">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">{group.eyebrow}</p>
                  <h2>{group.title}</h2>
                </div>
              </div>
              <div className="plan-grid">
                {group.plans.map((offer, i) => {
                  const recommended = group.id === "combos" && i === 1;
                  return (
                    <article
                      className={`plan-card ${recommended ? "featured" : ""}`}
                      key={offer.name}
                    >
                      {recommended && (
                        <span className="plan-badge">{t("Más recomendado", "Recommended", "Empfohlen")}</span>
                      )}
                      <div className="plan-top">
                        <span className="plan-index">0{i + 1}</span>
                        <h3>{offer.name}</h3>
                      </div>
                      <p className="plan-price">
                        {money(offer.price)}
                        {group.id === "marketing" && t("/mes", "/month", "/Monat")}
                        <small>
                          {group.id === "marketing"
                            ? t("Pago mensual", "Monthly fee", "Monatliche Gebühr")
                            : t("Desarrollo web + primer mes de marketing", "Web development + first month of marketing", "Webentwicklung + erster Marketingmonat")}
                        </small>
                      </p>
                      <WhatsAppLink
                        location={group.id}
                        className={`button full ${recommended ? "primary" : "outline"}`}
                        message={t(`Hola, me interesa ${offer.name} de ${money(offer.price)}${group.id === "marketing" ? "/mes" : ""}. Quisiera más información.`, `Hello, I am interested in ${offer.name} at ${money(offer.price)}${group.id === "marketing" ? "/month" : ""}. I would like more information.`, `Hallo, ich interessiere mich für ${offer.name} für ${money(offer.price)}${group.id === "marketing" ? "/Monat" : ""}. Ich hätte gern weitere Informationen.`)}
                      >
                        {t("Consultar", "Ask about", "Anfragen")} {offer.name} <span aria-hidden="true">↗</span>
                      </WhatsAppLink>
                      <p className="includes-label">{t("LO QUE INCLUYE", "WHAT'S INCLUDED", "ENTHALTENE LEISTUNGEN")}</p>
                      <ul className="feature-list">
                        {offer.features.map((feature) => (
                          <li key={feature}>
                            <span aria-hidden="true">↗</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>
              <aside className="conditions">
                <strong>{t("Ten en cuenta", "Please note", "Bitte beachten")}</strong>
                <p>{group.note}</p>
              </aside>
            </div>
          </section>
        ))}
        <section id="ejemplos" className="web-section examples-section">
          <div className="wrap">
            <div className="section-heading">
              <div><p className="eyebrow">{t("TRES MARCAS. TRES UNIVERSOS.", "THREE BRANDS. THREE WORLDS.", "DREI MARKEN. DREI WELTEN.")}</p><h2>{t("Imagina lo que podemos", "Imagine what we can", "Stellen Sie sich vor, was wir")}<br />{t("crear para tu negocio.", "create for your business.", "für Ihr Unternehmen gestalten können.")}</h2></div>
              <p>{t("Explora las demos completas: diseño, contenido y navegación pensados para cada tipo de marca.", "Explore our complete demos: design, content and navigation tailored to each type of brand.", "Entdecken Sie unsere vollständigen Demos: Design, Inhalte und Navigation für jeden Markentyp.")}</p>
            </div>
            <div className="example-grid">
              {([
                ["studio", "Áurea", t("Estudio de interiores", "Interior design studio", "Interior-Design-Studio"), t("Una mirada editorial: luz, materiales y espacios que transmiten calma.", "An editorial approach: light, materials and spaces that convey calm.", "Ein redaktioneller Ansatz: Licht, Materialien und Räume, die Ruhe vermitteln.")],
                ["food", "Mesa", t("Restaurante de temporada", "Seasonal restaurant", "Saisonrestaurant"), t("Una experiencia cálida con fotografía gastronómica y carta navegable.", "A warm experience with food photography and a browsable menu.", "Ein einladendes Erlebnis mit Food-Fotografie und navigierbarer Speisekarte.")],
                ["consulting", "Norte", t("Estrategia y consultoría", "Strategy and consulting", "Strategie und Beratung"), t("Una presencia clara y sobria que convierte experiencia en confianza.", "A clear, understated presence that turns expertise into trust.", "Ein klarer, zurückhaltender Auftritt, der Kompetenz in Vertrauen verwandelt.")],
              ] as const).map(([variant, title, category, text]) => (
                <article className={`example-card demo-card demo-card-${variant}`} key={variant}>
                  <a className="demo-preview-link" href={demoPath(variant)} target="_blank" rel="noopener noreferrer" aria-label={t(`Explorar demo de ${title} (abre en otra pestaña)`, `Explore ${title} demo (opens in a new tab)`, `Demo ${title} entdecken (öffnet neuen Tab)`)}>
                    <div className="demo-live-preview" aria-hidden="true"><iframe src={demoPath(variant)} title={t(`Vista previa de ${title}`, `Preview of ${title}`, `Vorschau von ${title}`)} loading="lazy" tabIndex={-1} /></div>
                    <span className="demo-preview-overlay">{t("Explorar demo", "Explore demo", "Demo entdecken")} <ArrowUpRight size={18}/></span>
                  </a>
                  <div className="example-info"><span className="tiny-label">{category}</span><h3>{title}</h3><p>{text}</p><a className="text-link" href={demoPath(variant)} target="_blank" rel="noopener noreferrer">{t("Ver demo completa", "View full demo", "Vollständige Demo ansehen")} <ArrowUpRight size={16}/></a></div>
                </article>
              ))}
            </div>
            <p className="examples-note">{t("Conceptos de marca creados por BR Digital System para mostrar distintas direcciones de diseño. Explora e interactúa con cada propuesta.", "Brand concepts created by BR Digital System to showcase different design directions. Explore and interact with each proposal.", "Von BR Digital System entwickelte Markenkonzepte, die verschiedene Designrichtungen zeigen. Entdecken Sie jede Variante interaktiv.")}</p>
          </div>
        </section>
        <section className="web-section benefits-section">
          <div className="wrap">
            <p className="eyebrow">{t("MÁS CERCA DE TUS CLIENTES", "CLOSER TO YOUR CUSTOMERS", "NÄHER AN IHREN KUNDEN")}</p>
            <h2>
              {t("Tu negocio tiene mucho que ofrecer.", "Your business has a lot to offer.", "Ihr Unternehmen hat viel zu bieten.")}
              <br />
              {t("Ayudemos a mostrarlo.", "Let's help you show it.", "Wir helfen Ihnen, es zu zeigen.")}
            </h2>
            <div className="benefit-grid">
              {benefits.map(([num, title, text]) => (
                <article key={num}>
                  <span className="benefit-number">
                    {num}
                    <span aria-hidden="true">↗</span>
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="web-section process-section">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{t("SIMPLE DE PRINCIPIO A FIN", "SIMPLE FROM START TO FINISH", "EINFACH VON ANFANG BIS ENDE")}</p>
                <h2>{t("De tu idea a tu página web.", "From your idea to your website.", "Von Ihrer Idee zur Website.")}</h2>
              </div>
              <p>
                {t("Te acompañamos en cuatro pasos.", "We guide you through four steps.", "Wir begleiten Sie in vier Schritten.")}
                <br />
                {t("Sin necesidad de saber de tecnología.", "No technical knowledge required.", "Keine technischen Vorkenntnisse erforderlich.")}
              </p>
            </div>
            <ol className="process-grid">
              {steps.map(([title, text], i) => (
                <li key={title}>
                  <span className="step-number">0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <span id="quote" aria-hidden="true" />
        <LeadQuote />
        <WebQuote planId={plan} onPlanChange={setPlan} />
        <section className="web-section" id="preguntas">
          <div className="wrap faq-layout">
            <div>
              <p className="eyebrow">{t("HABLEMOS CLARO", "LET'S BE CLEAR", "KLARHEIT VON ANFANG AN")}</p>
              <h2>{t("¿Te queda alguna duda?", "Any questions?", "Haben Sie noch Fragen?")}</h2>
              <p>{t("Aquí tienes las respuestas para elegir con tranquilidad.", "Find answers to help you choose with confidence.", "Hier finden Sie Antworten für eine sichere Entscheidung.")}</p>
              <WhatsAppLink location="faq" className="text-link">
                {t("Haznos tu pregunta ↗", "Ask us a question ↗", "Stellen Sie uns Ihre Frage ↗")}
              </WhatsAppLink>
            </div>
            <div className="faq-list">
              {webFaq.map((f) => (
                <details key={f.q}>
                  <summary>
                    {f.q}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section className="final-section" id="contacto">
          <div className="wrap final-inner">
            <div>
              <p className="eyebrow">{t("EL SIGUIENTE PASO ES UNA CONVERSACIÓN", "THE NEXT STEP IS A CONVERSATION", "DER NÄCHSTE SCHRITT IST EIN GESPRÄCH")}</p>
              <h2>
                {t("Hagamos que tu negocio", "Let's give your business", "Geben wir Ihrem Unternehmen")}
                <br />
                {t("tenga su lugar en internet", "its place on the web", "einen Platz im Internet")}<span>.</span>
              </h2>
              <p>{t("Cuéntanos tu idea. Te ayudamos a elegir por dónde empezar.", "Tell us your idea. We'll help you choose where to start.", "Erzählen Sie uns Ihre Idee. Wir helfen Ihnen bei der Wahl des Einstiegs.")}</p>
            </div>
            <div>
              <WhatsAppLink location="cta_final" className="button yellow">
                {t("Hablemos por WhatsApp", "Let's talk on WhatsApp", "Sprechen wir per WhatsApp")} <span aria-hidden="true">↗</span>
              </WhatsAppLink>
              <p className="contact-number">{WHATSAPP_DISPLAY}</p>
            </div>
          </div>
        </section>
      </main>
      <footer className="web-footer">
        <div className="wrap footer-inner">
          <div>
            <strong>{BRAND}</strong>
            <p>{t("Páginas web para emprendedores y pequeñas empresas de Perú.", "Websites for entrepreneurs and small businesses in Peru.", "Websites für Unternehmer und kleine Unternehmen in Peru.")}</p>
          </div>
          <div>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            <div className="social-links">
              {SOCIAL_LINKS.map((s) => (
                <a
                  href={s.url}
                  key={s.name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>
            © {new Date().getFullYear()} {BRAND}
          </span>
          <a href={"/privacy.html#"+lang}>{t("Privacidad y analítica", "Privacy and analytics", "Datenschutz und Webanalyse")}</a>
          <a href="#inicio">{t("Volver al inicio ↑", "Back to top ↑", "Nach oben ↑")}</a>
        </div>
      </footer>
      <aside
        className="mobile-contact"
        aria-label={t("Consulta rápida por WhatsApp", "Quick WhatsApp enquiry", "Schnelle WhatsApp-Anfrage")}
      >
        <WhatsAppLink location="boton_flotante">
          {t("Consultar por WhatsApp", "Enquire on WhatsApp", "Per WhatsApp anfragen")} <span aria-hidden="true">↗</span>
        </WhatsAppLink>
      </aside>
    </div>
  );
}
