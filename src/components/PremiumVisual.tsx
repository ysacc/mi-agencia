import { useState } from "react";
import { t } from "../lib/i18n";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { ArrowUpRight, Check, Code2, PenTool, LayoutTemplate, Layers3, MousePointer2, ShoppingBag, Smartphone, Workflow } from "lucide-react";

const localizedModes = () => [
  { name: t("Diseño web", "Web design", "Webdesign"), label: t("DISEÑO / UX", "DESIGN / UX", "DESIGN / UX"), number: "01", icon: LayoutTemplate, caption: t("Interfaces a medida, pensadas para orientar a tu cliente.", "Custom interfaces designed to guide your customers.", "Maßgeschneiderte Oberflächen, die Ihre Kunden gezielt führen."), tags: ["UI / UX", "Responsive", t("SEO inicial", "Initial SEO", "Basis-SEO")] },
  { name: "E-commerce", label: t("COMERCIO DIGITAL", "DIGITAL COMMERCE", "DIGITALER HANDEL"), number: "02", icon: ShoppingBag, caption: t("Una experiencia de compra clara, desde el catálogo hasta el pedido.", "A clear shopping experience, from browsing the catalog to placing an order.", "Ein klares Einkaufserlebnis, vom Katalog bis zur Bestellung."), tags: [t("Catálogo", "Catalog", "Katalog"), t("Carrito", "Cart", "Warenkorb"), "WhatsApp"] },
  { name: t("Sistemas", "Systems", "Systeme"), label: t("INGENIERÍA / PRODUCTO", "ENGINEERING / PRODUCT", "ENGINEERING / PRODUKT"), number: "03", icon: Workflow, caption: t("Herramientas para organizar la operación de tu negocio.", "Tools to organize your business operations.", "Werkzeuge zur Organisation Ihrer Geschäftsabläufe."), tags: [t("Automatización", "Automation", "Automatisierung"), t("Integraciones", "Integrations", "Integrationen"), "Dashboard"] },
] as const;

function WebCanvas({ kind }: { kind: number }) {
  if (kind === 1) return <div className="canvas-shop">
    <div className="canvas-nav"><strong>MIEL Y VAINILLA</strong><span>{t("Pastelería artesanal", "Artisan bakery", "Handgemachte Patisserie")}</span><ShoppingBag size={16} /></div>
    <div className="canvas-shop-body"><div><span>{t("UNA EXPERIENCIA DIGITAL", "A DIGITAL EXPERIENCE", "EIN DIGITALES ERLEBNIS")}</span><b>{t("Del catálogo", "From the catalog", "Vom Katalog")}<br />{t("al pedido.", "to the order.", "zur Bestellung.")}</b><i>{t("Explorar productos ↗", "Explore products ↗", "Produkte entdecken ↗")}</i></div><img src="/images/portfolio/miel-hero.webp" alt="" width={640} height={408} /></div>
    <div className="canvas-product-strip"><span>{t("Tortas", "Cakes", "Torten")}</span><span>{t("Postres", "Desserts", "Desserts")}</span><span>{t("Pedidos especiales", "Custom orders", "Sonderbestellungen")}</span></div>
  </div>;
  if (kind === 2) return <div className="canvas-system">
    <div className="canvas-nav"><strong>BR / WORKSPACE</strong><span><span className="online-dot" />{t(" Interfaz conceptual", " Concept interface", " Konzeptoberfläche")}</span></div>
    <div className="system-body"><div className="system-sidebar"><Layers3 size={19} /><span>{t("Resumen", "Overview", "Übersicht")}</span><span>{t("Pedidos", "Orders", "Bestellungen")}</span><span>{t("Clientes", "Customers", "Kunden")}</span><span>{t("Operación", "Operations", "Betrieb")}</span></div><div className="system-work"><small>{t("OPERACIÓN", "OPERATIONS", "BETRIEB")}</small><strong>{t("Tu negocio,", "Your business,", "Ihr Unternehmen,")}<br />{t("conectado.", "connected.", "vernetzt.")}</strong><div className="system-cards"><span><i>{t("En consulta", "Inquiry", "Anfrage")}</i><b>01</b></span><span><i>{t("Por confirmar", "Pending", "Ausstehend")}</i><b>02</b></span><span><i>{t("En revisión", "In review", "In Prüfung")}</i><b>03</b></span></div><div className="system-table"><span>{t("Flujo de atención", "Customer workflow", "Kundenprozess")}</span><span>{t("Nuevo pedido ", "New order ", "Neue Bestellung ")}<i>→</i>{t(" Revisión ", " Review ", " Prüfung ")}<i>→</i>{t(" Confirmación", " Confirmation", " Bestätigung")}</span></div></div></div>
  </div>;
  return <div className="canvas-design">
    <div className="canvas-nav"><strong>STUDIO<span>.</span></strong><span>{t("Diseño · Estrategia · Contacto", "Design · Strategy · Contact", "Design · Strategie · Kontakt")}</span><ArrowUpRight size={16}/></div>
    <div className="canvas-design-body"><div><small>{t("ESTUDIO CREATIVO / CONCEPTO", "CREATIVE STUDIO / CONCEPT", "KREATIVSTUDIO / KONZEPT")}</small><b>{t("Good", "Good", "Gutes")}<br />{t("design.", "design.", "Design.")}<br /><em>{t("Real impact.", "Real impact.", "Echte Wirkung.")}</em></b><span className="canvas-cta">{t("Explorar ↗", "Explore ↗", "Entdecken ↗")}</span></div><div className="canvas-shape"><div className="shape-orb"/><div className="shape-ring"/><div className="shape-cube"/><span>01 / 03</span></div></div>
    <div className="canvas-footer"><span>{t("FORMA + FUNCIÓN", "FORM + FUNCTION", "FORM + FUNKTION")}</span><span>{t("DISEÑADO PARA RECORDARSE ↗", "DESIGNED TO BE REMEMBERED ↗", "DESIGN, DAS IN ERINNERUNG BLEIBT ↗")}</span></div>
  </div>;
}

export function PremiumVisual() {
  const [mode, setMode] = useState(0);
  const modes = localizedModes();
  const active = modes[mode] ?? modes[0];
  return <MotionConfig reducedMotion="user">
    <div className="studio-demo">
      <div className="studio-toolbar"><span><span className="online-dot"/>{t(" EXPLORA LO QUE CREAMOS", " EXPLORE WHAT WE CREATE", " ENTDECKEN SIE UNSERE ARBEIT")}</span><span>BR / DIGITAL LAB</span></div>
      <div className="studio-stage">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div className="studio-browser" key={mode} initial={{ opacity: 0.55, y: 9, scale: .985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: .4, y: -6 }} transition={{ duration: .25 }}>
            <div className="studio-browser-head"><i/><i/><i/><span>{active.label}</span><Smartphone size={16}/></div>
            <WebCanvas kind={mode}/>
          </motion.div>
        </AnimatePresence>
        <div className="studio-layer"><span><MousePointer2 size={17}/></span><div><b>{t("Diseño + código", "Design + code", "Design + Code")}</b><small>{t("Experiencias memorables.", "Memorable experiences.", "Einprägsame Erlebnisse.")}</small></div><Check size={17}/></div>
      </div>
      <div className="studio-tabs" role="group" aria-label={t("Explorar tipos de soluciones", "Explore solution types", "Lösungsarten entdecken")}>
        {modes.map((item, index) => { const Icon = item.icon; return <button key={item.name} type="button" aria-pressed={mode===index} onClick={()=>setMode(index)}><Icon size={17}/>{item.name}</button>; })}
      </div>
      <div className="studio-caption" aria-live="polite"><span>{active.number} / 03</span><p>{active.caption}</p></div>
      <div className="studio-caption-tags">{active.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
      <p className="studio-note">{t("Vistas ilustrativas de diseño. Explora los proyectos reales a continuación.", "Illustrative design previews. Explore our real projects below.", "Illustrative Designvorschauen. Entdecken Sie unsere realen Projekte weiter unten.")}</p>
    </div>
  </MotionConfig>;
}

function RealSiteCapture({ kind, name, url, domain }: { kind: string; name: string; url: string; domain: string }) {
  return <a className="real-site-capture" href={url} target="_blank" rel="noopener noreferrer" aria-label={t(`Visitar la web de ${name} (abre en otra pestaña)`, `Visit ${name} website (opens in a new tab)`, `Website von ${name} besuchen (öffnet in neuem Tab)`)}>
    <img src={`/images/portfolio/${kind}-real.png`} alt={t(`Captura real de la página de inicio de ${name}`, `Actual screenshot of ${name} homepage`, `Original-Screenshot der Startseite von ${name}`)} width={1849} height={886} loading="lazy" decoding="async" />
    <span className="real-site-caption"><span>{domain}</span><span>{t("Visitar web ", "Visit website ", "Website besuchen ")}<ArrowUpRight size={15}/></span></span>
  </a>;
}

export function CaseVisual({ kind }: { kind: "miel" | "academy" }) {
  return <RealSiteCapture kind={kind} name={kind === "miel" ? "Miel y Vainilla" : "Ysacc Roncal Academy"} url={kind === "miel" ? "https://mielyvainilla.lat/" : "https://academy.ysaccroncal.dev/"} domain={kind === "miel" ? "mielyvainilla.lat" : "academy.ysaccroncal.dev"} />;
}

export function ProjectCaseVisual({ project }: { project: {kind:string;name:string;url:string;domain:string} }) {
  return <RealSiteCapture kind={project.kind} name={project.name} url={project.url} domain={project.domain} />;
}

export function TechRibbon(){
  return <div className="tech-ribbon" aria-label={t("Herramientas de diseño y desarrollo", "Design and development tools", "Design- und Entwicklungswerkzeuge")}>
    <span>{t("DISEÑO, DESARROLLO Y NEGOCIO", "DESIGN, DEVELOPMENT AND BUSINESS", "DESIGN, ENTWICKLUNG UND BUSINESS")}</span><div><span><PenTool size={20}/> Figma</span><span><Code2 size={20}/> React & TypeScript</span><span><Layers3 size={20}/> Next.js</span><span><Workflow size={20}/>{t(" APIs & automatización", " APIs & automation", " APIs & Automatisierung")}</span></div>
  </div>;
}
