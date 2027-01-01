import { useState } from "react";
import type { FormEvent } from "react";
import { CONTACT_EMAIL, WHATSAPP_DISPLAY } from "../lib/site";
import { buildWhatsAppUrl } from "../lib/whatsapp";
import { trackFormSubmit, trackWhatsAppClick, trackLeadStart } from "../lib/analytics";

const SERVICES = ["Página web o landing", "Tienda online y catálogo", "Implementación Figma / React", "Sistema a medida / automatización", "Mejoras y SEO", "Otro proyecto"];

function leadMessage(service: string, project: string, deadline: string) {
  return [
    "Hola BR Digital System, quisiera cotizar un proyecto.",
    `Servicio: ${service}.`,
    `Necesidad: ${project.trim()}`,
    `Plazo: ${deadline || "Por definir"}.`,
  ].join("\n");
}

export default function LeadQuote() {
  const [started, setStarted] = useState(false);
  const [service, setService] = useState(SERVICES[0]);
  const [project, setProject] = useState("");
  const [deadline, setDeadline] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!project.trim()) return;
    const context = { page: window.location.pathname, location: "contacto_proyecto", service };
    trackFormSubmit(context);
    trackWhatsAppClick(context);
    window.location.assign(buildWhatsAppUrl({ message: leadMessage(service, project, deadline) }));
  }
  return <section className="web-section lead-section" id="cotizar-proyecto">
    <div className="wrap lead-layout">
      <div>
        <p className="eyebrow">COTIZACIÓN PERSONALIZADA</p>
        <h2>Cuéntanos qué necesitas. Empecemos por lo que más importa.</h2>
        <p>¿Ya tienes un diseño, una tienda o un sistema que necesita mejoras? Podemos cotizar un primer entregable o un proyecto completo.</p>
        <p><strong>Contacto comercial:</strong> <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a><br />WhatsApp: {WHATSAPP_DISPLAY}</p>
      </div>
      <form className="lead-card" onSubmit={submit} onFocus={() => {if (!started) {setStarted(true); trackLeadStart({page:window.location.pathname, location:"contacto_proyecto"});}}}>
        <label htmlFor="lead-service">¿Qué buscas?</label>
        <select id="lead-service" value={service} onChange={event => setService(event.target.value)}>
          {SERVICES.map((item) => <option key={item}>{item}</option>)}
        </select>
        <label htmlFor="lead-project">Describe tu proyecto</label>
        <textarea id="lead-project" rows={4} required maxLength={800} value={project} onChange={event => setProject(event.target.value)} placeholder="Ej. quiero implementar una landing de Figma o necesito ordenar mis pedidos..." />
        <label htmlFor="lead-deadline">¿Cuándo lo necesitas?</label>
        <select id="lead-deadline" value={deadline} onChange={event => setDeadline(event.target.value)}>
          <option value="">Por definir</option><option>Esta semana</option><option>En las próximas dos semanas</option><option>Este mes</option><option>Flexible</option>
        </select>
        <button className="button primary full" type="submit" disabled={!project.trim()}>Preparar consulta por WhatsApp <span aria-hidden="true">↗</span></button>
        <p className="privacy-note">Abrimos WhatsApp con tu consulta lista para revisar y enviar. No guardamos el texto en este sitio ni lo enviamos a analítica. La disponibilidad, el alcance y el precio se confirman de forma personalizada.</p>
      </form>
    </div>
  </section>
}
