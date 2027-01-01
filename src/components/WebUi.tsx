import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { BRAND } from "../lib/site";
import { buildWhatsAppUrl } from "../lib/whatsapp";
import { trackWhatsAppClick } from "../lib/analytics";
import { t, lang } from "../lib/i18n";

export function WhatsAppLink({
  children,
  location,
  service = t("Páginas web", "Websites", "Websites"),
  className = "button primary",
  message = t("Hola BR Digital System, quiero una página web para mi negocio.", "Hello BR Digital System, I would like a website for my business.", "Hallo BR Digital System, ich möchte eine Website für mein Unternehmen."),
}: {
  children: ReactNode;
  location: string;
  service?: string;
  className?: string;
  message?: string;
}) {
  return (
    <a
      className={className}
      href={buildWhatsAppUrl({
        message,
        location,
      })}
      onClick={() =>
        trackWhatsAppClick({
          page: window.location.pathname,
          location,
          service,
        })
      }
    >
      {children}
    </a>
  );
}
export function WebNav() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Element && !event.target.closest(".web-header")) setExpanded(null);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);
  function closeMenu() { setOpen(false); setExpanded(null); }
  const groups = [
    { id: "services", label: t("Servicios", "Services", "Leistungen"), links: [
      [t("Qué hacemos", "What we do", "Was wir tun"), "servicios", t("Web, SEO y marketing digital", "Web, SEO and digital marketing", "Web, SEO und digitales Marketing")],
      [t("Soluciones para tu negocio", "Solutions for your business", "Lösungen für Ihr Unternehmen"), "soluciones", t("Tiendas, reservas y sistemas", "Online shops, bookings and systems", "Onlineshops, Buchungen und Systeme")],
      [t("Por dónde empezar", "Where to start", "Wo Sie anfangen können"), "ofertas", t("Figma, landing o automatización", "Figma, landing pages or automation", "Figma, Landingpages oder Automatisierung")],
      [t("Por sector", "By industry", "Nach Branche"), "sectores", t("Soluciones según tu actividad", "Solutions tailored to your industry", "Lösungen für Ihre Branche")],
    ] },
    { id: "plans", label: t("Planes", "Plans", "Pakete"), links: [
      [t("Desarrollo web", "Web development", "Webentwicklung"), "planes", t("Planes de pago único", "One-time payment plans", "Pakete mit Einmalzahlung")],
      [t("Marketing mensual", "Monthly marketing", "Monatliches Marketing"), "marketing", t("Contenido y presencia en redes", "Content and social presence", "Inhalte und Social-Media-Auftritt")],
      [t("Web + marketing", "Web + marketing", "Web + Marketing"), "combos", t("Combos para empezar", "Starter bundles", "Einsteigerpakete")],
      [t("Calcula tu presupuesto", "Calculate your quote", "Preis berechnen"), "cotizador", t("Personaliza una estimación", "Customize an estimate", "Individuelles Angebot kalkulieren")],
    ] },
  ];
  function dropdown(group: (typeof groups)[number]) {
    return <div className="nav-item" key={group.id}>
      <button className="nav-group-toggle" type="button" aria-expanded={expanded === group.id} aria-controls={`nav-${group.id}`} onClick={() => setExpanded(expanded === group.id ? null : group.id)}>{group.label}<ChevronDown size={14} aria-hidden="true" /></button>
      <div id={`nav-${group.id}`} className="nav-dropdown" hidden={expanded !== group.id}>
        {group.links.map(([label, id, description]) => <a key={id} href={`#${id}`} onClick={closeMenu}><strong>{label}</strong><small>{description}</small></a>)}
      </div>
    </div>;
  }
  return (
    <header className="web-header">
      <div className="wrap nav-inner">
        <a className="brand" href="#inicio" aria-label={`${BRAND}, ${t("inicio", "home", "Start")}`}>
          <img src="/images/favicon-192.png" width="42" height="42" alt="" />
          <span>
            BR <b>Digital System</b>
            <small>{t("TECNOLOGÍA PARA TU CRECIMIENTO", "TECHNOLOGY FOR YOUR GROWTH", "TECHNOLOGIE FÜR IHR WACHSTUM")}</small>
          </span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => { setOpen(!open); setExpanded(null); }}
        >
          {open ? t("Cerrar ✕", "Close ✕", "Schließen ✕") : t("Menú ☰", "Menu ☰", "Menü ☰")}
        </button>
        <nav
          id="main-nav"
          className={open ? "nav-links is-open" : "nav-links"}
          aria-label={t("Navegación principal", "Main navigation", "Hauptnavigation")}
          onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setExpanded(null); }}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              const trigger = e.currentTarget.querySelector<HTMLButtonElement>('.nav-group-toggle[aria-expanded="true"]');
              setOpen(false);
              setExpanded(null);
              if (window.matchMedia("(max-width:1100px)").matches) document.querySelector<HTMLButtonElement>(".menu-toggle")?.focus();
              else trigger?.focus();
            }
          }}
        >
          <a href="#inicio" onClick={closeMenu}>{t("Inicio", "Home", "Start")}</a>
          {dropdown(groups[0])}
          <a href="#casos" onClick={closeMenu}>{t("Proyectos", "Projects", "Projekte")}</a>
          <a href="#ejemplos" onClick={closeMenu}>{t("Demos", "Demos", "Demos")}</a>
          {dropdown(groups[1])}
          <a href="#cotizar-proyecto" onClick={closeMenu}>{t("Contacto", "Contact", "Kontakt")}</a>
          <span className="language-switch" aria-label={t("Idioma", "Language", "Sprache")}>
            <a href="/" lang="es" aria-current={lang === "es" ? "page" : undefined} aria-label="Español">ES</a> · <a href="/en" lang="en" aria-current={lang === "en" ? "page" : undefined} aria-label="English">EN</a> · <a href="/de" lang="de" aria-current={lang === "de" ? "page" : undefined} aria-label="Deutsch">DE</a>
          </span>
          <WhatsAppLink location="menu" className="button nav-cta">
            {t("Hablemos", "Let’s talk", "Kontakt aufnehmen")} <span aria-hidden="true">↗</span>
          </WhatsAppLink>
        </nav>
      </div>
    </header>
  );
}
export function SitePreview({
  variant = "studio",
}: {
  variant?: "studio" | "food" | "consulting";
}) {
  return (
    <div className={`site-preview preview-${variant}`} aria-hidden="true">
      <div className="browser-bar">
        <i />
        <i />
        <i />
        <span>{t("tu-negocio.pe", "your-business.pe", "ihr-unternehmen.pe")}</span>
      </div>
      <div className="preview-content">
        <div className="preview-nav">
          <b>
            {variant === "food"
              ? t("MESA", "TABLE", "TAFEL")
              : variant === "consulting"
                ? "NEXO"
                : t("ESTUDIO.", "STUDIO.", "STUDIO.")}
          </b>
          <span>{t("Inicio · Nosotros · Contacto", "Home · About us · Contact", "Start · Über uns · Kontakt")}</span>
        </div>
        <div className="preview-body">
          <div>
            <small>
              {variant === "food"
                ? t("HECHO CON DEDICACIÓN", "MADE WITH CARE", "MIT LIEBE GEMACHT")
                : t("IDEAS QUE TOMAN FORMA", "IDEAS TAKING SHAPE", "IDEEN NEHMEN FORM AN")}
            </small>
            <h3>
              {variant === "food" ? (
                <>
                  {t("El sabor de", "The taste of", "Der Geschmack von")}
                  <br />
                  {t("sentirse en casa.", "feeling at home.", "Zuhause.")}
                </>
              ) : variant === "consulting" ? (
                <>
                  {t("Tu próximo", "Your next", "Ihr nächster")}
                  <br />
                  {t("gran paso.", "big step.", "großer Schritt.")}
                </>
              ) : (
                <>
                  {t("Diseño que", "Design that", "Design, das")}
                  <br />
                  {t("deja huella.", "leaves a mark.", "Spuren hinterlässt.")}
                </>
              )}
            </h3>
            <p>{t("Un espacio para mostrar lo que hace único a tu negocio.", "A place to show what makes your business unique.", "Ein Ort, an dem Sie zeigen, was Ihr Unternehmen einzigartig macht.")}</p>
            <span className="preview-button">{t("Conoce más ↗", "Learn more ↗", "Mehr erfahren ↗")}</span>
          </div>
          <div className="preview-art">
            <div className="art-ring" />
            <div className="art-block" />
          </div>
        </div>
        <div className="preview-bottom">
          <span>{t("01 / TU ESENCIA", "01 / YOUR ESSENCE", "01 / IHRE ESSENZ")}</span>
          <span>{t("Ideas claras. Grandes posibilidades.", "Clear ideas. Great possibilities.", "Klare Ideen. Große Möglichkeiten.")}</span>
        </div>
      </div>
    </div>
  );
}
