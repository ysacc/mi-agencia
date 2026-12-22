import { useState } from "react";
import type { projectCases } from "../data/growth";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { ArrowUpRight, Check, Code2, PenTool, LayoutTemplate, Layers3, MousePointer2, ShoppingBag, Smartphone, Workflow } from "lucide-react";

const modes = [
  { name: "Diseño web", label: "DISEÑO / UX", number: "01", icon: LayoutTemplate, caption: "Interfaces a medida, pensadas para orientar a tu cliente.", tags: ["UI / UX", "Responsive", "SEO inicial"] },
  { name: "E-commerce", label: "COMERCIO DIGITAL", number: "02", icon: ShoppingBag, caption: "Una experiencia de compra clara, desde el catálogo hasta el pedido.", tags: ["Catálogo", "Carrito", "WhatsApp"] },
  { name: "Sistemas", label: "INGENIERÍA / PRODUCTO", number: "03", icon: Workflow, caption: "Herramientas para organizar la operación de tu negocio.", tags: ["Automatización", "Integraciones", "Dashboard"] },
] as const;

function WebCanvas({ kind }: { kind: number }) {
  if (kind === 1) return <div className="canvas-shop">
    <div className="canvas-nav"><strong>MIEL Y VAINILLA</strong><span>Pastelería artesanal</span><ShoppingBag size={16} /></div>
    <div className="canvas-shop-body"><div><span>UNA EXPERIENCIA DIGITAL</span><b>Del catálogo<br />al pedido.</b><i>Explorar productos ↗</i></div><img src="/images/portfolio/miel-hero.webp" alt="" width={640} height={408} /></div>
    <div className="canvas-product-strip"><span>Tortas</span><span>Postres</span><span>Pedidos especiales</span></div>
  </div>;
  if (kind === 2) return <div className="canvas-system">
    <div className="canvas-nav"><strong>BR / WORKSPACE</strong><span><span className="online-dot" /> Interfaz conceptual</span></div>
    <div className="system-body"><div className="system-sidebar"><Layers3 size={19} /><span>Resumen</span><span>Pedidos</span><span>Clientes</span><span>Operación</span></div><div className="system-work"><small>OPERACIÓN</small><strong>Tu negocio,<br />conectado.</strong><div className="system-cards"><span><i>En consulta</i><b>01</b></span><span><i>Por confirmar</i><b>02</b></span><span><i>En revisión</i><b>03</b></span></div><div className="system-table"><span>Flujo de atención</span><span>Nuevo pedido <i>→</i> Revisión <i>→</i> Confirmación</span></div></div></div>
  </div>;
  return <div className="canvas-design">
    <div className="canvas-nav"><strong>STUDIO<span>.</span></strong><span>Diseño · Estrategia · Contacto</span><ArrowUpRight size={16}/></div>
    <div className="canvas-design-body"><div><small>ESTUDIO CREATIVO / CONCEPTO</small><b>Good<br />design.<br /><em>Real impact.</em></b><span className="canvas-cta">Explorar ↗</span></div><div className="canvas-shape"><div className="shape-orb"/><div className="shape-ring"/><div className="shape-cube"/><span>01 / 03</span></div></div>
    <div className="canvas-footer"><span>FORMA + FUNCIÓN</span><span>DISEÑADO PARA RECORDARSE ↗</span></div>
  </div>;
}

export function PremiumVisual() {
  const [mode, setMode] = useState(0);
  const active = modes[mode] ?? modes[0];
  return <MotionConfig reducedMotion="user">
    <div className="studio-demo">
      <div className="studio-toolbar"><span><span className="online-dot"/> EXPLORA LO QUE CREAMOS</span><span>BR / DIGITAL LAB</span></div>
      <div className="studio-stage">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div className="studio-browser" key={mode} initial={{ opacity: 0.55, y: 9, scale: .985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: .4, y: -6 }} transition={{ duration: .25 }}>
            <div className="studio-browser-head"><i/><i/><i/><span>{active.label}</span><Smartphone size={16}/></div>
            <WebCanvas kind={mode}/>
          </motion.div>
        </AnimatePresence>
        <div className="studio-layer"><span><MousePointer2 size={17}/></span><div><b>Diseño + código</b><small>Experiencias memorables.</small></div><Check size={17}/></div>
      </div>
      <div className="studio-tabs" role="group" aria-label="Explorar tipos de soluciones">
        {modes.map((item, index) => { const Icon = item.icon; return <button key={item.name} type="button" aria-pressed={mode===index} onClick={()=>setMode(index)}><Icon size={17}/>{item.name}</button>; })}
      </div>
      <div className="studio-caption" aria-live="polite"><span>{active.number} / 03</span><p>{active.caption}</p></div>
      <div className="studio-caption-tags">{active.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
      <p className="studio-note">Vistas ilustrativas de diseño. Explora los proyectos reales a continuación.</p>
    </div>
  </MotionConfig>;
}

export function CaseVisual({ kind }: { kind: "miel" | "academy" }) {
  const miel = kind === "miel";
  return <div className={`portfolio-art portfolio-${kind}`} aria-hidden="true">
    <span className="portfolio-label">{miel ? "Comercio digital / 01" : "Edtech / 02"}</span>
    <div className="portfolio-window">
      <div className="portfolio-browser"><span>● ● ●</span><small>{miel ? "mielyvainilla.lat" : "academy.ysaccroncal.dev"}</small><ArrowUpRight size={15}/></div>
      {miel ? <div className="portfolio-miel-body"><div><small>PASTELERÍA ARTESANAL</small><b>Momentos<br />especiales.</b><i>Ver productos ↗</i></div><img src="/images/portfolio/miel-hero.webp" alt="" width={640} height={408} loading="lazy" /></div> : <div className="portfolio-academy-body"><div><small>FORMACIÓN PRÁCTICA</small><b>Aprende.<br />Construye.<br /><em>Publica.</em></b><i>Ver programas ↗</i></div><div className="portfolio-code"><span><Code2 size={15}/> developer.ts</span><code><em>const</em> proyecto = {'{'}<br/> &nbsp;skills: [<i>"React"</i>],<br/> &nbsp;next: <i>"construir"</i><br/>{'}'};<br/><br/><em>await</em> deploy(proyecto);</code><small><span className="online-dot"/> Proyecto listo para producción</small></div></div>}
    </div>
    <span className="portfolio-foot">Recreación visual de la propuesta publicada</span>
  </div>;
}

export function ProjectCaseVisual({ project }: { project: (typeof projectCases)[number] }) {
  return <div className={`portfolio-art portfolio-${project.kind}`} aria-hidden="true">
    <span className="portfolio-label">{project.label}</span>
    <div className="portfolio-window">
      <div className="portfolio-browser"><span>● ● ●</span><small>{project.domain}</small><ArrowUpRight size={15}/></div>
      <div className="project-concept"><div><small>{project.label}</small><b>{project.headline}</b><span className="project-concept-cta">{project.tags[2]} ↗</span></div><div className="project-concept-cards">{project.tags.map((tag,index)=><span key={tag}><small>0{index+1}</small>{tag}<ArrowUpRight size={13}/></span>)}</div></div>
    </div>
    <span className="portfolio-foot">Recreación visual de la propuesta publicada</span>
  </div>;
}

export function TechRibbon(){
  return <div className="tech-ribbon" aria-label="Herramientas de diseño y desarrollo">
    <span>DISEÑO, DESARROLLO Y NEGOCIO</span><div><span><PenTool size={20}/> Figma</span><span><Code2 size={20}/> React & TypeScript</span><span><Layers3 size={20}/> Next.js</span><span><Workflow size={20}/> APIs & automatización</span></div>
  </div>;
}
