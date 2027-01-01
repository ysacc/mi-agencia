import { useEffect, useState } from "react";
import "./App.css";
import "@fontsource-variable/manrope/index.css";
import "./Premium.css";
import { PLANS, CONDITIONS, money } from "./data/plans";
import type { PlanId } from "./data/plans";
import { WEB_FAQ } from "./data/webFaq";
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
import { projectCases, quickOffers, sectorLinks } from "./data/growth";

const benefits = [
  [
    "01",
    "Que te encuentren y te conozcan",
    "Reúne tu información, servicios y contacto en un solo lugar. Comparte tu enlace donde estén tus clientes.",
  ],
  [
    "02",
    "Una buena primera impresión",
    "Presenta tu negocio con un diseño ordenado, legible y adaptado a celulares, tablets y computadoras.",
  ],
  [
    "03",
    "De la visita a la conversación",
    "Dale a tus visitantes un camino claro para hacerte una consulta por WhatsApp. Sin vueltas.",
  ],
];
const steps = [
  [
    "Cuéntanos tu idea",
    "Elige un plan y conversemos por WhatsApp sobre tu negocio.",
  ],
  [
    "Definimos el alcance",
    "Revisamos lo que necesitas y acordamos presupuesto, condiciones y plazo.",
  ],
  [
    "Creamos y revisamos",
    "Nos entregas tus materiales. Diseñamos y ajustamos en las rondas de tu plan.",
  ],
  [
    "Publicamos tu web",
    "Con tu aprobación y el dominio y hosting listos, coordinamos la publicación.",
  ],
];

export default function App() {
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
        Saltar al contenido
      </a>
      <WebNav />
      <main id="contenido" tabIndex={-1}>
        <section id="inicio" className="hero-section">
          <div className="hero-grid wrap">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="status-dot" /> PÁGINAS WEB PARA NEGOCIOS EN
                PERÚ
              </p>
              <h1>
                Diseño que conecta. <span>Tecnología que impulsa.</span>
              </h1>
              <p className="hero-description">
                Agencia de diseño y desarrollo web en Perú. Creamos interfaces, tiendas y sistemas a medida para que tu marca destaque y convierta visitas en oportunidades.
              </p>
              <p className="hero-price">
                Planes web desde <strong>{money(PLANS[0].price)}</strong>
                <span>Pago único por desarrollo</span>
              </p>
              <div className="hero-actions">
                <a className="button primary" href="#cotizar-proyecto" onClick={() => trackPrimaryCta({page:"/", location:"hero", label:"Solicitar cotización"})}>
                  Solicitar cotización <span aria-hidden="true">↗</span>
                </a>
                <WhatsAppLink className="text-link" location="hero" message="Hola BR Digital System, quisiera información y una cotización para mi negocio.">Hablar por WhatsApp ↗</WhatsAppLink>
                <a className="text-link" href="#casos">
                  Ver proyectos reales <span aria-hidden="true">→</span>
                </a>
              </div>
              <p className="hero-footnote">
                Dominio, hosting y mantenimiento se cotizan por separado.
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
            <div className="section-heading"><div><p className="eyebrow">EMPIEZA POR UN ENTREGABLE</p><h2>Elige por dónde comenzar.</h2></div><p>Propuestas por alcance, sin comprometer funciones, plazos ni precio antes de revisar lo que necesitas.</p></div>
            <div className="growth-offer-grid">{quickOffers.map((offer,index)=>{const Icon=[PenTool,Globe,Workflow][index];return <article className="growth-offer" key={offer.name}><span className="growth-icon"><Icon size={25}/></span><h3>{offer.name}</h3><p>{offer.description}</p><p className="growth-brief">{offer.brief}</p><WhatsAppLink className="button primary full" location="oferta_rapida" service={offer.service} message={`Hola BR Digital System, quiero cotizar: ${offer.name}. Me gustaría revisar el alcance y presupuesto de mi proyecto.`} >Cotizar por WhatsApp ↗</WhatsAppLink><a className="text-link" href={offer.detail}>Ver alcance ↗</a></article>})}</div>
          </div>
        </section>
        <section id="casos" className="web-section case-section">
          <div className="wrap">
            <div className="section-heading">
              <div><p className="eyebrow">PROYECTOS REALES · NO DEMOSTRACIONES</p><h2>Nuestro trabajo, en el mundo real.</h2></div>
              <p>Proyectos publicados, propios y de negocios reales. Explora cómo convertimos necesidades de negocio en experiencias digitales reales.</p>
            </div>
            <div className="case-grid">
              <article className="case-card">
                <CaseVisual kind="miel" />
                <div className="case-copy"><span className="tiny-label">COMERCIO DIGITAL · PASTELERÍA FAMILIAR</span><h3>Miel y Vainilla</h3><p>Catálogo por categorías, opciones de presentación, venta por mayor y consultas por WhatsApp. La solución organiza el camino del producto al pedido.</p><div className="case-actions"><a className="text-link" href="/casos/miel-y-vainilla">Ver caso ↗</a><a className="text-link" href="https://mielyvainilla.lat/" target="_blank" rel="noopener noreferrer">Visitar web ↗</a></div></div>
              </article>
              <article className="case-card">
                <CaseVisual kind="academy" />
                <div className="case-copy"><span className="tiny-label">CAPTACIÓN · PROYECTO EDUCATIVO PROPIO</span><h3>Ysacc Roncal Academy</h3><p>Oferta de formación organizada por programa, temario detallado, metodología y solicitud de información. Una ruta clara desde el interés hasta el contacto.</p><div className="case-actions"><a className="text-link" href="/casos/academy">Ver caso ↗</a><a className="text-link" href="https://academy.ysaccroncal.dev/" target="_blank" rel="noopener noreferrer">Visitar web ↗</a></div></div>
              </article>
              {projectCases.map(project => <article className="case-card" key={project.kind}>
                <ProjectCaseVisual project={project} />
                <div className="case-copy"><span className="tiny-label">{project.category}</span><h3>{project.name}</h3><p>{project.description}</p><div className="case-actions"><a className="text-link" href={project.detail}>Ver caso ↗</a><a className="text-link" href={project.url} target="_blank" rel="noopener noreferrer">Visitar web ↗</a></div></div>
              </article>)}
            </div>
            <a className="button primary" href="#cotizar-proyecto">Quiero una solución para mi negocio ↗</a>
          </div>
        </section>
        <CommercialVideos />
        <section id="servicios" className="web-section benefits-section">
          <div className="wrap">
            <p className="eyebrow">SERVICIOS PARA CRECER</p>
            <h2>Tu negocio merece más clientes, no solo una página web.</h2>
            <p>
              En BR Digital System creamos páginas web profesionales,
              optimizamos tu presencia en Google y desarrollamos campañas de
              marketing para impulsar tu negocio.
            </p>
            <div className="benefit-grid">
              {[
                [
                  "Desarrollo web",
                  "Páginas web modernas, rápidas, adaptadas a celulares y enfocadas en convertir visitantes en clientes.",
                ],
                [
                  "Posicionamiento SEO",
                  "Optimizamos tu página para mejorar su visibilidad en Google y facilitar que potenciales clientes encuentren tu negocio. El SEO inicial no garantiza aparecer en los primeros resultados.",
                ],
                [
                  "Marketing digital",
                  "Creamos contenido y campañas para Facebook, Instagram y TikTok, ayudando a las empresas a llegar a más personas y generar oportunidades de venta. La gestión de anuncios es un servicio adicional y la inversión publicitaria no está incluida.",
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
            <p className="eyebrow">SOLUCIONES SEGÚN TU NECESIDAD</p>
            <h2 id="solutions-title">Encuentra el servicio que encaja con tu negocio.</h2>
            <div className="service-grid">
              {[
                ["Página web para negocios", "Servicios, horarios, confianza y contacto.", "/web-para-negocios"],
                ["Tienda online", "Catálogo, pedidos y gestión de productos.", "/tienda-online"],
                ["Sistemas a medida", "Automatiza tareas, integra datos y centraliza procesos.", "/sistemas-a-medida"],
                ["Figma a React / Next.js", "Apoyo de desarrollo para agencias y diseñadores.", "/desarrollo-figma-react"],
                ["Carta digital para restaurantes", "Carta móvil, categorías y consulta sin PDF.", "/carta-digital-restaurantes"],
                ["Web para reservas y servicios", "Presenta zonas, disponibilidad y solicita cotización.", "/web-para-servicios-y-reservas"],
              ].map(([title, desc, url], index) => { const Icon = [Globe, ShoppingBag, Workflow, PenTool, Utensils, CalendarDays][index]; return <a className="service-tile" href={url} key={url}><div className="service-tile-top"><span className="service-tile-icon"><Icon size={25}/></span><ArrowUpRight size={19}/></div><strong>{title}</strong><p>{desc}</p><span className="tile-caption">Explorar solución</span></a>; })}
            </div>
          </div>
        </section>
        <section id="sectores" className="web-section growth-sectors">
          <div className="wrap">
            <div className="section-heading"><div><p className="eyebrow">SOLUCIONES POR SECTOR</p><h2>Una web que entiende tu día a día.</h2></div><p>Descubre qué información, funcionalidades y pasos de cotización necesita tu tipo de negocio.</p></div>
            <div className="sector-grid">{sectorLinks.map(([title,desc,url])=><a href={url} className="sector-link" key={url}><div><strong>{title}</strong><span>{desc}</span></div><ArrowUpRight size={21}/></a>)}</div>
          </div>
        </section>
        <section id="planes" className="web-section">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">UNA INVERSIÓN CLARA</p>
                <h2>Una web para cada etapa.</h2>
              </div>
              <p>
                Empieza con lo que necesitas hoy.
                <br />
                Conoce qué incluye cada plan antes de elegir.
              </p>
            </div>
            <div className="plan-grid">
              {PLANS.map((p, i) => (
                <article
                  className={`plan-card ${p.featured ? "featured" : ""}`}
                  key={p.id}
                >
                  {p.featured && (
                    <span className="plan-badge">
                      PARA DAR EL SIGUIENTE PASO
                    </span>
                  )}
                  <div className="plan-top">
                    <span className="plan-index">0{i + 1}</span>
                    <h3>{p.name}</h3>
                    <p>{p.description}</p>
                  </div>
                  <p className="plan-price">
                    {money(p.price)}
                    <small>Pago único por desarrollo</small>
                  </p>
                  <button
                    className={`button full ${p.featured ? "primary" : "outline"}`}
                    type="button"
                    onClick={() => selectPlan(p.id)}
                  >
                    Elegir {p.name} <span aria-hidden="true">↗</span>
                  </button>
                  <p className="includes-label">LO QUE INCLUYE</p>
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
              aria-label="Condiciones de los planes"
            >
              <strong>Antes de elegir, ten en cuenta</strong>
              <ul>
                {CONDITIONS.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </aside>
          </div>
        </section>
        {[
          {
            id: "marketing",
            title: "Marketing mensual para tu negocio.",
            eyebrow: "PRESENCIA EN REDES SOCIALES",
            note: "Los reels se elaboran con material proporcionado por el cliente o recursos gráficos acordados. La inversión publicitaria se paga por separado. La gestión de anuncios es adicional a los planes Presencia y Crecimiento; Impulso incluye la gestión de una campaña.",
            plans: [
              {
                name: "Presencia",
                price: 149,
                features: [
                  "4 publicaciones",
                  "Textos y calendario básico",
                  "Facebook e Instagram",
                ],
              },
              {
                name: "Crecimiento",
                price: 299,
                features: [
                  "8 publicaciones",
                  "2 reels sencillos",
                  "Adaptación a Facebook, Instagram y TikTok",
                ],
              },
              {
                name: "Impulso",
                price: 499,
                features: [
                  "12 publicaciones y 4 reels",
                  "Programación de contenido",
                  "Gestión de una campaña",
                  "Reporte mensual",
                ],
              },
            ],
          },
          {
            id: "combos",
            title: "Tu web y tu primer mes de marketing.",
            eyebrow: "COMBOS COMERCIALES",
            note: "Los precios de los combos corresponden al desarrollo web más el primer mes de marketing. No existe renovación automática del desarrollo web. Después, el marketing es opcional. Dominio, hosting y funcionalidades personalizadas se cotizan aparte; la inversión publicitaria se paga por separado.",
            plans: [
              {
                name: "Combo Emprende",
                price: 249,
                features: [
                  "Web Emprendedor",
                  "SEO esencial",
                  "Primer mes de Plan Presencia",
                  "Después, marketing opcional desde S/ 149/mes",
                ],
              },
              {
                name: "Combo Crece Digital",
                price: 499,
                features: [
                  "Web Negocio",
                  "SEO inicial",
                  "Primer mes de Plan Crecimiento",
                  "Después, marketing opcional a S/ 299/mes",
                ],
              },
              {
                name: "Combo Marca Pro",
                price: 899,
                features: [
                  "Web Profesional",
                  "SEO inicial ampliado",
                  "Primer mes de Plan Impulso",
                  "Después, marketing opcional a S/ 499/mes",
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
                        <span className="plan-badge">Más recomendado</span>
                      )}
                      <div className="plan-top">
                        <span className="plan-index">0{i + 1}</span>
                        <h3>{offer.name}</h3>
                      </div>
                      <p className="plan-price">
                        {money(offer.price)}
                        {group.id === "marketing" && "/mes"}
                        <small>
                          {group.id === "marketing"
                            ? "Pago mensual"
                            : "Desarrollo web + primer mes de marketing"}
                        </small>
                      </p>
                      <WhatsAppLink
                        location={group.id}
                        className={`button full ${recommended ? "primary" : "outline"}`}
                        message={`Hola, me interesa ${offer.name} de ${money(offer.price)}${group.id === "marketing" ? "/mes" : ""}. Quisiera más información.`}
                      >
                        Consultar {offer.name} <span aria-hidden="true">↗</span>
                      </WhatsAppLink>
                      <p className="includes-label">LO QUE INCLUYE</p>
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
                <strong>Ten en cuenta</strong>
                <p>{group.note}</p>
              </aside>
            </div>
          </section>
        ))}
        <section id="ejemplos" className="web-section examples-section">
          <div className="wrap">
            <div className="section-heading">
              <div><p className="eyebrow">TRES MARCAS. TRES UNIVERSOS.</p><h2>Imagina lo que podemos<br />crear para tu negocio.</h2></div>
              <p>Explora las demos completas: diseño, contenido y navegación pensados para cada tipo de marca.</p>
            </div>
            <div className="example-grid">
              {([
                ["studio", "Áurea", "Estudio de interiores", "Una mirada editorial: luz, materiales y espacios que transmiten calma."],
                ["food", "Mesa", "Restaurante de temporada", "Una experiencia cálida con fotografía gastronómica y carta navegable."],
                ["consulting", "Norte", "Estrategia y consultoría", "Una presencia clara y sobria que convierte experiencia en confianza."],
              ] as const).map(([variant, title, category, text]) => (
                <article className={`example-card demo-card demo-card-${variant}`} key={variant}>
                  <a className="demo-preview-link" href={`/demos/${variant}.html`} target="_blank" rel="noopener noreferrer" aria-label={`Explorar demo de ${title} (abre en otra pestaña)`}>
                    <div className="demo-live-preview" aria-hidden="true"><iframe src={`/demos/${variant}.html`} title={`Vista previa de ${title}`} loading="lazy" tabIndex={-1} /></div>
                    <span className="demo-preview-overlay">Explorar demo <ArrowUpRight size={18}/></span>
                  </a>
                  <div className="example-info"><span className="tiny-label">{category}</span><h3>{title}</h3><p>{text}</p><a className="text-link" href={`/demos/${variant}.html`} target="_blank" rel="noopener noreferrer">Ver demo completa <ArrowUpRight size={16}/></a></div>
                </article>
              ))}
            </div>
            <p className="examples-note">Conceptos de marca creados por BR Digital System para mostrar distintas direcciones de diseño. Explora e interactúa con cada propuesta.</p>
          </div>
        </section>
        <section className="web-section benefits-section">
          <div className="wrap">
            <p className="eyebrow">MÁS CERCA DE TUS CLIENTES</p>
            <h2>
              Tu negocio tiene mucho que ofrecer.
              <br />
              Ayudemos a mostrarlo.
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
                <p className="eyebrow">SIMPLE DE PRINCIPIO A FIN</p>
                <h2>De tu idea a tu página web.</h2>
              </div>
              <p>
                Te acompañamos en cuatro pasos.
                <br />
                Sin necesidad de saber de tecnología.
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
        <LeadQuote />
        <WebQuote planId={plan} onPlanChange={setPlan} />
        <section className="web-section" id="preguntas">
          <div className="wrap faq-layout">
            <div>
              <p className="eyebrow">HABLEMOS CLARO</p>
              <h2>¿Te queda alguna duda?</h2>
              <p>Aquí tienes las respuestas para elegir con tranquilidad.</p>
              <WhatsAppLink location="faq" className="text-link">
                Haznos tu pregunta ↗
              </WhatsAppLink>
            </div>
            <div className="faq-list">
              {WEB_FAQ.map((f) => (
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
              <p className="eyebrow">EL SIGUIENTE PASO ES UNA CONVERSACIÓN</p>
              <h2>
                Hagamos que tu negocio
                <br />
                tenga su lugar en internet<span>.</span>
              </h2>
              <p>Cuéntanos tu idea. Te ayudamos a elegir por dónde empezar.</p>
            </div>
            <div>
              <WhatsAppLink location="cta_final" className="button yellow">
                Hablemos por WhatsApp <span aria-hidden="true">↗</span>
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
            <p>Páginas web para emprendedores y pequeñas empresas de Perú.</p>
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
          <a href="#inicio">Volver al inicio ↑</a>
        </div>
      </footer>
      <aside
        className="mobile-contact"
        aria-label="Consulta rápida por WhatsApp"
      >
        <WhatsAppLink location="boton_flotante">
          Consultar por WhatsApp <span aria-hidden="true">↗</span>
        </WhatsAppLink>
      </aside>
    </div>
  );
}
