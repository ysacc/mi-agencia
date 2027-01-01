import { useState } from "react";
import type { FormEvent } from "react";
import { CONTACT_EMAIL, WHATSAPP_DISPLAY } from "../lib/site";
import { buildWhatsAppUrl } from "../lib/whatsapp";
import { trackFormSubmit, trackWhatsAppClick, trackLeadStart } from "../lib/analytics";
import { t } from "../lib/i18n";

const SERVICES = ["Página web o landing", "Tienda online y catálogo", "Implementación Figma / React", "Sistema a medida / automatización", "Mejoras y SEO", "Otro proyecto"];
function localizedServices() {
  return [
    t(SERVICES[0], "Website or landing page", "Website oder Landingpage"),
    t(SERVICES[1], "Online shop and catalogue", "Onlineshop und Katalog"),
    t(SERVICES[2], "Figma / React implementation", "Figma- / React-Umsetzung"),
    t(SERVICES[3], "Custom system / automation", "Individuelles System / Automatisierung"),
    t(SERVICES[4], "Improvements and SEO", "Optimierungen und SEO"),
    t(SERVICES[5], "Another project", "Anderes Projekt"),
  ];
}
const DEADLINES = ["", "Esta semana", "En las próximas dos semanas", "Este mes", "Flexible"];
function localizedDeadlines() {
  return [
    t("Por definir", "To be decided", "Noch offen"),
    t("Esta semana", "This week", "Diese Woche"),
    t("En las próximas dos semanas", "In the next two weeks", "In den nächsten zwei Wochen"),
    t("Este mes", "This month", "Diesen Monat"),
    t("Flexible", "Flexible", "Flexibel"),
  ];
}
function leadMessage(service: string, project: string, deadline: string) {
  return [
    t("Hola BR Digital System, quisiera cotizar un proyecto.", "Hello BR Digital System, I would like a quote for a project.", "Hallo BR Digital System, ich hätte gerne ein Angebot für ein Projekt."),
    t(`Servicio: ${service}.`, `Service: ${service}.`, `Leistung: ${service}.`),
    t(`Necesidad: ${project.trim()}`, `Requirement: ${project.trim()}`, `Anforderung: ${project.trim()}`),
    t(`Plazo: ${deadline}.`, `Timing: ${deadline}.`, `Zeitrahmen: ${deadline}.`),
  ].join("\n");
}

export default function LeadQuote() {
  const services = localizedServices();
  const deadlines = localizedDeadlines();
  const [started, setStarted] = useState(false);
  const [service, setService] = useState(SERVICES[0]);
  const [project, setProject] = useState("");
  const [deadline, setDeadline] = useState(DEADLINES[0]);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!project.trim()) return;
    const context = { page: window.location.pathname, location: "contacto_proyecto", service: SERVICES.includes(service) ? service : SERVICES[0] };
    trackFormSubmit(context);
    trackWhatsAppClick(context);
    window.location.assign(buildWhatsAppUrl({ message: leadMessage(services[SERVICES.indexOf(service)] || services[0], project, deadlines[DEADLINES.indexOf(deadline)] || deadlines[0]) }));
  }
  return <section className="web-section lead-section" id="cotizar-proyecto">
    <div className="wrap lead-layout">
      <div>
        <p className="eyebrow">{t("COTIZACIÓN PERSONALIZADA", "PERSONALIZED QUOTE", "INDIVIDUELLES ANGEBOT")}</p>
        <h2>{t("Cuéntanos qué necesitas. Empecemos por lo que más importa.", "Tell us what you need. Let’s start with what matters most.", "Erzählen Sie uns, was Sie brauchen. Beginnen wir mit dem Wichtigsten.")}</h2>
        <p>{t("¿Ya tienes un diseño, una tienda o un sistema que necesita mejoras? Podemos cotizar un primer entregable o un proyecto completo.", "Already have a design, an online shop or a system that needs improvement? We can quote an initial deliverable or an entire project.", "Haben Sie bereits ein Design, einen Shop oder ein System, das verbessert werden soll? Wir erstellen ein Angebot für einen ersten Teil oder das gesamte Projekt.")}</p>
        <p><strong>{t("Contacto comercial:", "Business enquiries:", "Geschäftliche Anfragen:")}</strong> <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a><br />WhatsApp: {WHATSAPP_DISPLAY}</p>
      </div>
      <form className="lead-card" onSubmit={submit} onFocus={() => {if (!started) {setStarted(true); trackLeadStart({page:window.location.pathname, location:"contacto_proyecto"});}}}>
        <label htmlFor="lead-service">{t("¿Qué buscas?", "What are you looking for?", "Was suchen Sie?")}</label>
        <select id="lead-service" value={service} onChange={event => setService(event.target.value)}>
          {services.map((item, index) => <option key={index} value={SERVICES[index]}>{item}</option>)}
        </select>
        <label htmlFor="lead-project">{t("Describe tu proyecto", "Describe your project", "Beschreiben Sie Ihr Projekt")}</label>
        <textarea id="lead-project" rows={4} required maxLength={800} value={project} onChange={event => setProject(event.target.value)} placeholder={t("Ej. quiero implementar una landing de Figma o necesito ordenar mis pedidos...", "E.g. I want to implement a Figma landing page or organize my orders...", "Z. B. möchte ich eine Figma-Landingpage umsetzen oder meine Bestellungen besser organisieren...")} />
        <label htmlFor="lead-deadline">{t("¿Cuándo lo necesitas?", "When do you need it?", "Wann brauchen Sie es?")}</label>
        <select id="lead-deadline" value={deadline} onChange={event => setDeadline(event.target.value)}>
          {deadlines.map((label,index) => <option key={index} value={DEADLINES[index]}>{label}</option>)}
        </select>
        <button className="button primary full" type="submit" disabled={!project.trim()}>{t("Preparar consulta por WhatsApp", "Prepare enquiry via WhatsApp", "Anfrage über WhatsApp vorbereiten")} <span aria-hidden="true">↗</span></button>
        <p className="privacy-note">{t("Abrimos WhatsApp con tu consulta lista para revisar y enviar. No guardamos el texto en este sitio ni lo enviamos a analítica. La disponibilidad, el alcance y el precio se confirman de forma personalizada.", "We open WhatsApp with your enquiry ready to review and send. We do not store the text on this site or send it to analytics. Availability, scope and price are confirmed individually.", "Wir öffnen WhatsApp mit Ihrer Anfrage, die Sie prüfen und abschicken können. Wir speichern den Text weder auf dieser Website noch senden wir ihn an Analysedienste. Verfügbarkeit, Umfang und Preis werden individuell bestätigt.")}</p>
      </form>
    </div>
  </section>
}
