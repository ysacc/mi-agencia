import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { BRAND } from "../lib/site";
import { buildWhatsAppUrl } from "../lib/whatsapp";
import { trackWhatsAppClick } from "../lib/analytics";

export function WhatsAppLink({
  children,
  location,
  service = "Páginas web",
  className = "button primary",
  message = "Hola BR Digital System, quiero una página web para mi negocio.",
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
    { id: "services", label: "Servicios", links: [
      ["Qué hacemos", "servicios", "Web, SEO y marketing digital"],
      ["Soluciones para tu negocio", "soluciones", "Tiendas, reservas y sistemas"],
      ["Por dónde empezar", "ofertas", "Figma, landing o automatización"],
      ["Por sector", "sectores", "Soluciones según tu actividad"],
    ] },
    { id: "plans", label: "Planes", links: [
      ["Desarrollo web", "planes", "Planes de pago único"],
      ["Marketing mensual", "marketing", "Contenido y presencia en redes"],
      ["Web + marketing", "combos", "Combos para empezar"],
      ["Calcula tu presupuesto", "cotizador", "Personaliza una estimación"],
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
        <a className="brand" href="#inicio" aria-label={`${BRAND}, inicio`}>
          <img src="/images/favicon-192.png" width="42" height="42" alt="" />
          <span>
            BR <b>Digital System</b>
            <small>TECNOLOGÍA PARA TU CRECIMIENTO</small>
          </span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => { setOpen(!open); setExpanded(null); }}
        >
          {open ? "Cerrar ✕" : "Menú ☰"}
        </button>
        <nav
          id="main-nav"
          className={open ? "nav-links is-open" : "nav-links"}
          aria-label="Navegación principal"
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
          <a href="#inicio" onClick={closeMenu}>Inicio</a>
          {dropdown(groups[0])}
          <a href="#casos" onClick={closeMenu}>Proyectos</a>
          <a href="#ejemplos" onClick={closeMenu}>Demos</a>
          {dropdown(groups[1])}
          <a href="#cotizar-proyecto" onClick={closeMenu}>Contacto</a>
          <span className="language-switch" aria-label="Idioma"><a href="/en" lang="en">EN</a> · <a href="/de" lang="de">DE</a></span>
          <WhatsAppLink location="menu" className="button nav-cta">
            Hablemos <span aria-hidden="true">↗</span>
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
        <span>tu-negocio.pe</span>
      </div>
      <div className="preview-content">
        <div className="preview-nav">
          <b>
            {variant === "food"
              ? "MESA"
              : variant === "consulting"
                ? "NEXO"
                : "ESTUDIO."}
          </b>
          <span>Inicio · Nosotros · Contacto</span>
        </div>
        <div className="preview-body">
          <div>
            <small>
              {variant === "food"
                ? "HECHO CON DEDICACIÓN"
                : "IDEAS QUE TOMAN FORMA"}
            </small>
            <h3>
              {variant === "food" ? (
                <>
                  El sabor de
                  <br />
                  sentirse en casa.
                </>
              ) : variant === "consulting" ? (
                <>
                  Tu próximo
                  <br />
                  gran paso.
                </>
              ) : (
                <>
                  Diseño que
                  <br />
                  deja huella.
                </>
              )}
            </h3>
            <p>Un espacio para mostrar lo que hace único a tu negocio.</p>
            <span className="preview-button">Conoce más ↗</span>
          </div>
          <div className="preview-art">
            <div className="art-ring" />
            <div className="art-block" />
          </div>
        </div>
        <div className="preview-bottom">
          <span>01 / TU ESENCIA</span>
          <span>Ideas claras. Grandes posibilidades.</span>
        </div>
      </div>
    </div>
  );
}
