import { useState } from "react";
import type { FormEvent } from "react";
import {
  EXTRA_SECTION_PRICE,
  getLocalizedPlans,
  estimateQuote,
  getPlan,
  money,
  quoteMessage,
} from "../data/plans";
import type { PlanId } from "../data/plans";
import { t } from "../lib/i18n";
import { buildWhatsAppUrl } from "../lib/whatsapp";
import { trackFormSubmit, trackWhatsAppClick } from "../lib/analytics";

export default function WebQuote({
  planId,
  onPlanChange,
}: {
  planId: PlanId;
  onPlanChange: (id: PlanId) => void;
}) {
  const plans = getLocalizedPlans();
  const domainOptions = ["Aún no tengo", "Sí, ya tengo", "No estoy seguro"];
  const domains = [
    t("Aún no tengo", "Not yet", "Noch nicht"),
    t("Sí, ya tengo", "Yes, I have one", "Ja, ich habe eine"),
    t("No estoy seguro", "I'm not sure", "Ich bin mir nicht sicher"),
  ];
  const [extras, setExtras] = useState("0");
  const [domain, setDomain] = useState(domainOptions[0]);
  const [business, setBusiness] = useState("");
  const count = Number(extras);
  const valid =
    extras.trim() !== "" &&
    Number.isSafeInteger(count) &&
    count >= 0 &&
    Number.isSafeInteger(count * EXTRA_SECTION_PRICE + getPlan(planId).price);
  const quote = estimateQuote(planId, valid ? count : 0);
  const plan = plans.find(p => p.id === planId)!;
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!valid) return;
    trackFormSubmit({
      page: window.location.pathname,
      location: "cotizador",
      service: quote.plan.name,
    });
    trackWhatsAppClick({
      page: window.location.pathname,
      location: "cotizador",
      service: quote.plan.name,
    });
    window.location.assign(
      buildWhatsAppUrl({
        message: quoteMessage(planId, count, domains[domainOptions.indexOf(domain)] || domains[0], business),
      }),
    );
  }
  return (
    <section
      className="web-section quote-section"
      id="cotizador"
      aria-labelledby="quote-title"
    >
      <div className="wrap quote-layout">
        <div>
          <p className="eyebrow">{t("TU WEB, A TU MEDIDA", "YOUR WEBSITE, YOUR WAY", "IHRE WEBSITE NACH MASS")}</p>
          <h2 id="quote-title">
            {t("Haz números.", "Work out the numbers.", "Berechnen Sie die Kosten.")}
            <br />
            {t("Da el siguiente paso.", "Take the next step.", "Machen Sie den nächsten Schritt.")}
          </h2>
          <p>
            {t("Elige una base y cuéntanos qué necesitas. Revisaremos tu idea contigo antes de confirmar el presupuesto.", "Choose a starting point and tell us what you need. We’ll review your idea with you before confirming the quote.", "Wählen Sie ein Basispaket und erzählen Sie uns, was Sie brauchen. Wir besprechen Ihre Idee, bevor wir das Angebot bestätigen.")}
          </p>
          <div className="quote-note">
            <span aria-hidden="true">↗</span>
            <p>
              {t("Sin pagos en esta etapa.", "No payment at this stage.", "In dieser Phase fallen keine Zahlungen an.")}
              <br />
              <strong>{t("Primero, conversemos.", "Let’s talk first.", "Sprechen wir zuerst miteinander.")}</strong>
            </p>
          </div>
        </div>
        <form className="quote-card" onSubmit={submit}>
          <div className="form-grid">
            <label>
              {t("Tu plan", "Your plan", "Ihr Paket")}
              <select
                value={planId}
                onChange={(e) => {
                  onPlanChange(e.target.value as PlanId);
                  setExtras("0");
                }}
              >
                {plans.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — {money(p.price)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {t("¿Ya tienes dominio?", "Do you already have a domain?", "Haben Sie bereits eine Domain?")}
              <select
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
              >
                {domains.map((label, i) => <option key={i} value={domainOptions[i]}>{label}</option>)}
              </select>
            </label>
          </div>
          <label htmlFor="extras">
            {t(`Secciones adicionales · ${money(EXTRA_SECTION_PRICE)} cada una`, `Additional sections · ${money(EXTRA_SECTION_PRICE)} each`, `Zusätzliche Abschnitte · je ${money(EXTRA_SECTION_PRICE)}`)}
          </label>
          <input
            id="extras"
            type="number"
            inputMode="numeric"
            min="0"
            step="1"
            required
            value={extras}
            onChange={(e) => setExtras(e.target.value)}
            aria-invalid={!valid}
            aria-describedby="extra-help"
          />
          <p
            className={
              quote.needsValidation || !valid
                ? "field-help warning"
                : "field-help"
            }
            id="extra-help"
          >
            {!valid
              ? t("Escribe un número entero válido desde cero.", "Enter a valid whole number of zero or more.", "Geben Sie eine ganze Zahl ab null ein.")
              : quote.needsValidation
                ? t(`Solicitas hasta ${quote.requestedSections} secciones: supera las ${quote.plan.sections} del plan. Estos extras requieren validar el alcance; no se aprueban automáticamente ni añaden páginas.`, `You request up to ${quote.requestedSections} sections, exceeding the plan’s ${quote.plan.sections}. Extras require scope approval and do not add pages or get approved automatically.`, `Sie fragen bis zu ${quote.requestedSections} Abschnitte an; das Paket enthält ${quote.plan.sections}. Zusatzleistungen müssen geprüft werden; sie werden nicht automatisch genehmigt und fügen keine Seiten hinzu.`)
                : t(
                    `El plan incluye hasta ${quote.plan.sections} secciones en ${quote.plan.pages === 1 ? "una página" : `hasta ${quote.plan.pages} páginas`}. Cualquier extra requiere validar el alcance.`,
                    `The plan includes up to ${quote.plan.sections} sections across ${quote.plan.pages === 1 ? "one page" : `up to ${quote.plan.pages} pages`}. All extras require scope confirmation.`,
                    `Das Paket enthält bis zu ${quote.plan.sections} Abschnitte auf ${quote.plan.pages === 1 ? "einer Seite" : `bis zu ${quote.plan.pages} Seiten`}. Zusatzleistungen müssen geprüft werden.`)}
          </p>
          <label htmlFor="business">
            {t("Nombre del negocio", "Business name", "Unternehmensname")} <span className="optional">{t("(opcional)", "(optional)", "(optional)")}</span>
          </label>
          <input
            id="business"
            autoComplete="organization"
            placeholder={t("¿Cómo se llama tu negocio?", "What is your business called?", "Wie heißt Ihr Unternehmen?")}
            maxLength={80}
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
          />
          <div className="quote-breakdown">
            <span>{t("Plan", "Plan", "Paket")} {plan.name}</span>
            <span>{money(quote.plan.price)}</span>
            <span>{t("Secciones adicionales", "Additional sections", "Zusätzliche Abschnitte")} {valid ? `(${count})` : ""}</span>
            <span>{valid ? money(quote.extraCost) : "—"}</span>
          </div>
          <div className="quote-total" aria-live="polite" aria-atomic="true">
            <span>
              {t("Desarrollo estimado", "Estimated development", "Geschätzte Entwicklungskosten")}
              <small>
                {t("Pago único", "One-time payment", "Einmalige Zahlung")}{" "}
                {quote.needsValidation ? t("· sujeto a validación", "· subject to confirmation", "· vorbehaltlich Prüfung") : ""}
              </small>
            </span>
            <strong>{valid ? money(quote.total) : "—"}</strong>
          </div>
          <p className="field-help">
            {t("Dominio, hosting y mantenimiento se cotizan por separado. No incluye tienda online ni panel administrable.", "Domain, hosting and maintenance are quoted separately. Online shop and admin panel are not included.", "Domain, Hosting und Wartung werden separat angeboten. Onlineshop und Verwaltungsoberfläche sind nicht enthalten.")}
          </p>
          <button
            className="button primary full"
            type="submit"
            disabled={!valid}
          >
            {t("Consultar presupuesto por WhatsApp", "Request a quote via WhatsApp", "Angebot über WhatsApp anfragen")} <span aria-hidden="true">↗</span>
          </button>
          <p className="privacy-note">
            {t("Tus datos no se guardan en esta web. Al continuar se abrirá WhatsApp con el resumen; tú decides si envías el mensaje.", "Your details are not stored on this site. Continuing opens WhatsApp with the summary; you decide whether to send it.", "Ihre Angaben werden nicht auf dieser Website gespeichert. Beim Fortfahren öffnet sich WhatsApp mit der Zusammenfassung; Sie entscheiden, ob Sie die Nachricht senden.")}
          </p>
        </form>
      </div>
    </section>
  );
}
