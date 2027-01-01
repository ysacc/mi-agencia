import React from "react";
import { t } from "../../lib/i18n";
import { getCampaign } from "../campaignConfig";
import CampaignLayout from "../components/CampaignLayout";
import CampaignHero from "../components/CampaignHero";
import PainPoints, { type PainItem } from "../components/PainPoints";
import BenefitsGrid, { type BenefitItem } from "../components/BenefitsGrid";
import SolutionExamples, {
  type SolutionExample,
} from "../components/SolutionExamples";
import ProcessSteps, { type ProcessStep } from "../components/ProcessSteps";
import CampaignFAQ, { type FaqItem } from "../components/CampaignFAQ";
import CampaignCTA from "../components/CampaignCTA";
import RelatedServices from "../components/RelatedServices";
import Reveal from "../components/Reveal";
import Icon from "../components/Icon";
import SystemMockup from "../components/visuals/SystemMockup";
import JsonLd from "../../components/JsonLd";
import {
  buildBreadcrumb,
  buildFaqPage,
  buildGraph,
  buildServiceGraph,
} from "../../lib/structuredData";

const SistemasAMedida: React.FC = () => {
  const campaign = getCampaign("sistemas-a-medida");

  const PAINS: PainItem[] = [
    {
      title: t(
        "Varios Excel y nadie sabe cuál es la versión buena",
        "Multiple spreadsheets and no one knows which version is right",
        "Mehrere Excel-Dateien, und niemand kennt die richtige Version",
      ),
      text: t(
        "El archivo se copia, se comparte por chat y cada área termina trabajando con datos distintos.",
        "The file is copied, shared in chats, and different teams end up working with different data.",
        "Die Datei wird kopiert, im Chat geteilt, und am Ende arbeiten die Bereiche mit unterschiedlichen Daten.",
      ),
    },
    {
      title: t(
        "Información que se copia de un lado a otro a mano",
        "Information copied manually from one place to another",
        "Informationen werden manuell von einem Ort zum anderen kopiert",
      ),
      text: t(
        "Los mismos datos se vuelven a escribir en otra planilla, en un correo y en un documento. Cada copia es una oportunidad de error.",
        "The same data gets retyped in another spreadsheet, an email and a document. Each copy is another chance for error.",
        "Dieselben Daten werden erneut in Tabellen, E-Mails und Dokumente eingegeben. Jede Kopie birgt ein Fehlerrisiko.",
      ),
    },
    {
      title: t(
        "Solo una persona sabe dónde está todo",
        "Only one person knows where everything is",
        "Nur eine Person weiß, wo alles zu finden ist",
      ),
      text: t(
        "Si esa persona no está, la operación se frena. El conocimiento vive en su cabeza y en sus archivos.",
        "If that person is absent, operations slow down. Knowledge lives in their head and files.",
        "Fällt diese Person aus, stockt der Ablauf. Das Wissen steckt in ihrem Kopf und ihren Dateien.",
      ),
    },
    {
      title: t(
        "Los reportes toman horas de armar",
        "Reports take hours to prepare",
        "Berichte kosten Stunden",
      ),
      text: t(
        "Cuando por fin están listos, la información ya cambió y sirve para explicar el pasado, no para decidir.",
        "By the time they're ready, the data has changed; it's useful for explaining the past, not making decisions.",
        "Bis sie fertig sind, haben sich die Daten bereits geändert. Sie erklären die Vergangenheit, helfen aber nicht bei Entscheidungen.",
      ),
    },
    {
      title: t(
        "Aprobaciones y pedidos que se pierden en el chat",
        "Approvals and orders lost in chats",
        "Freigaben und Bestellungen gehen im Chat unter",
      ),
      text: t(
        "Lo que se autorizó, quién lo pidió y cuándo, queda enterrado en conversaciones sin rastro ni orden.",
        "What was approved, who requested it and when gets buried in conversations with no trace or order.",
        "Was genehmigt wurde, wer es wann angefragt hat, geht in unübersichtlichen Unterhaltungen unter.",
      ),
    },
    {
      title: t(
        "Sin control de quién hizo cada cambio",
        "No control over who made each change",
        "Keine Kontrolle darüber, wer Änderungen vorgenommen hat",
      ),
      text: t(
        "No hay historial ni permisos: cualquiera puede modificar un dato crítico y nadie se entera hasta que falla algo.",
        "There's no history or permissions: anyone can edit critical data, and no one notices until something fails.",
        "Es fehlen Änderungsverlauf und Rechte: Jeder kann kritische Daten ändern, und niemand merkt es, bis etwas schiefläuft.",
      ),
    },
  ];

  const BENEFITS: BenefitItem[] = [
    {
      icon: "panel",
      title: t(
        "Sistemas web a medida",
        "Custom web systems",
        "Individuelle Websysteme",
      ),
      text: t(
        "Construidos sobre tu proceso real, no sobre el molde de un software genérico que hay que forzar.",
        "Built around your real process, not a generic software template you have to force to fit.",
        "Auf Grundlage Ihrer tatsächlichen Abläufe entwickelt, statt ein Standardtool passend machen zu müssen.",
      ),
    },
    {
      icon: "dashboard",
      title: t(
        "Dashboards e indicadores",
        "Dashboards and metrics",
        "Dashboards und Kennzahlen",
      ),
      text: t(
        "La información que hoy armas a mano, disponible al momento y con los cortes que tú necesitas mirar.",
        "The information you currently assemble manually is available immediately, with the breakdowns you need.",
        "Die bisher manuell aufbereiteten Informationen stehen sofort zur Verfügung, mit den für Sie relevanten Auswertungen.",
      ),
    },
    {
      icon: "shield",
      title: t(
        "Roles y permisos",
        "Roles and permissions",
        "Rollen und Berechtigungen",
      ),
      text: t(
        "Cada persona ve y edita solo lo que le corresponde, con historial de cambios y trazabilidad.",
        "Each person sees and edits only what is relevant to them, with a clear change history and traceability.",
        "Jede Person sieht und bearbeitet nur ihren Zuständigkeitsbereich, mit Änderungsverlauf und Nachvollziehbarkeit.",
      ),
    },
    {
      icon: "users",
      title: t(
        "Gestión de clientes y operaciones",
        "Customer and operations management",
        "Kunden- und Betriebsverwaltung",
      ),
      text: t(
        "Clientes, pedidos, inventarios, tareas o expedientes centralizados en un solo lugar consultable.",
        "Customers, orders, inventory, tasks or records centralized in one place you can search.",
        "Kunden, Bestellungen, Bestände, Aufgaben und Akten zentral an einem Ort abrufbar.",
      ),
    },
    {
      icon: "plug",
      title: t("Integración con APIs", "API integrations", "API-Integrationen"),
      text: t(
        "Conectamos el sistema con las herramientas que ya usas para que los datos dejen de viajar a mano.",
        "We connect the system to the tools you already use, so information no longer needs manual transfer.",
        "Wir verbinden das System mit Ihren vorhandenen Werkzeugen, damit Daten nicht mehr manuell übertragen werden müssen.",
      ),
    },
    {
      icon: "clock",
      title: t("Automatizaciones", "Automation", "Automatisierung"),
      text: t(
        "Tareas repetitivas que se ejecutan solas: cálculos, avisos, generación de documentos y cargas periódicas.",
        "Repetitive tasks run on their own: calculations, alerts, document generation and scheduled imports.",
        "Wiederkehrende Aufgaben laufen automatisch: Berechnungen, Hinweise, Dokumentenerstellung und regelmäßige Importe.",
      ),
    },
    {
      icon: "bot",
      title: t(
        "Chatbots e IA cuando aportan valor",
        "Chatbots and AI where they add value",
        "Chatbots und KI, wenn sie Mehrwert bieten",
      ),
      text: t(
        "Los proponemos únicamente cuando resuelven un problema concreto y medible, no por moda.",
        "We only recommend them when they solve a specific, measurable problem, not simply because they're trendy.",
        "Wir schlagen sie nur vor, wenn sie ein konkretes, messbares Problem lösen, nicht weil sie im Trend liegen.",
      ),
    },
    {
      icon: "layers",
      title: t(
        "Arquitectura escalable",
        "Scalable architecture",
        "Skalierbare Architektur",
      ),
      text: t(
        "Preparada para sumar módulos, usuarios y volumen sin tener que rehacer el sistema.",
        "Ready for more modules, users and volume without having to rebuild the system.",
        "Bereit für zusätzliche Module, Nutzer und Datenmengen, ohne das System neu aufzubauen.",
      ),
    },
    {
      icon: "support",
      title: t(
        "Acompañamiento técnico",
        "Technical support",
        "Technische Begleitung",
      ),
      text: t(
        "Capacitación de tu equipo, soporte tras la puesta en marcha y mejoras por etapas.",
        "Training for your team, support after launch, and improvements in stages.",
        "Schulung Ihres Teams, Unterstützung nach dem Start und schrittweise Verbesserungen.",
      ),
    },
  ];

  const EXAMPLES: SolutionExample[] = [
    {
      icon: "users",
      title: t(
        "Gestión de clientes y seguimiento comercial",
        "Customer management and sales follow-up",
        "Kundenverwaltung und Vertriebsnachverfolgung",
      ),
      text: t(
        "Para equipos que hoy siguen sus oportunidades en una planilla compartida.",
        "For teams currently tracking opportunities in a shared spreadsheet.",
        "Für Teams, die ihre Vertriebschancen bisher in einer gemeinsamen Tabelle verfolgen.",
      ),
      items: [
        t(
          "Ficha única por cliente",
          "Single record per customer",
          "Ein Datensatz pro Kunde",
        ),
        t(
          "Estados y responsables por caso",
          "Statuses and owners for each case",
          "Status und Verantwortliche pro Vorgang",
        ),
        t(
          "Historial de contactos y documentos",
          "Contact and document history",
          "Kontakt- und Dokumentenverlauf",
        ),
        t(
          "Alertas de seguimiento pendiente",
          "Pending follow-up alerts",
          "Hinweise auf offene Nachverfolgungen",
        ),
      ],
    },
    {
      icon: "box",
      title: t(
        "Operaciones, pedidos e inventario",
        "Operations, orders and inventory",
        "Betrieb, Bestellungen und Bestände",
      ),
      text: t(
        "Cuando el control de qué entró, qué salió y qué queda depende de varias planillas.",
        "When tracking incoming, outgoing and remaining stock depends on multiple spreadsheets.",
        "Wenn Zu-, Abgänge und Restbestände über mehrere Tabellen verwaltet werden.",
      ),
      items: [
        t(
          "Registro de movimientos",
          "Transaction records",
          "Bewegungsprotokoll",
        ),
        t(
          "Stock por almacén o punto de venta",
          "Stock by warehouse or point of sale",
          "Bestand nach Lager oder Verkaufsstelle",
        ),
        t("Alertas de mínimos", "Low-stock alerts", "Mindestbestandshinweise"),
        t(
          "Reportes de rotación",
          "Inventory turnover reports",
          "Umschlagsberichte",
        ),
      ],
    },
    {
      icon: "table",
      title: t(
        "Paneles de indicadores para dirección",
        "Management metrics dashboards",
        "Kennzahlen-Dashboards für die Geschäftsleitung",
      ),
      text: t(
        "Para dejar de armar el mismo reporte manual cada semana o cada cierre de mes.",
        "Stop creating the same manual report every week or month-end.",
        "Erstellen Sie nicht mehr jede Woche oder zum Monatsabschluss denselben Bericht von Hand.",
      ),
      items: [
        t(
          "Indicadores por área",
          "Metrics by department",
          "Kennzahlen nach Bereich",
        ),
        t(
          "Comparativos por periodo",
          "Period comparisons",
          "Zeitraumvergleiche",
        ),
        t(
          "Exportación a Excel o PDF",
          "Export to Excel or PDF",
          "Export nach Excel oder PDF",
        ),
        t(
          "Acceso según el rol",
          "Role-based access",
          "Rollenbasierter Zugriff",
        ),
      ],
    },
    {
      icon: "form",
      title: t(
        "Flujos de aprobación y documentos",
        "Approval workflows and documents",
        "Freigabeprozesse und Dokumente",
      ),
      text: t(
        "Solicitudes, autorizaciones y expedientes que hoy viajan por chat y correo.",
        "Requests, authorizations and files currently passed around through chat and email.",
        "Anfragen, Genehmigungen und Akten, die derzeit per Chat und E-Mail weitergereicht werden.",
      ),
      items: [
        t("Formularios internos", "Internal forms", "Interne Formulare"),
        t(
          "Aprobación por niveles",
          "Multi-level approvals",
          "Mehrstufige Freigaben",
        ),
        t(
          "Generación automática de documentos",
          "Automatic document generation",
          "Automatische Dokumentenerstellung",
        ),
        t(
          "Trazabilidad de cada decisión",
          "Traceability of every decision",
          "Nachvollziehbarkeit jeder Entscheidung",
        ),
      ],
    },
    {
      icon: "plug",
      title: t(
        "Integraciones y automatizaciones puntuales",
        "Targeted integrations and automations",
        "Gezielte Integrationen und Automatisierungen",
      ),
      text: t(
        "Cuando el sistema ya existe pero el trabajo manual está en conectarlo con lo demás.",
        "When a system already exists but the manual work lies in connecting it to everything else.",
        "Wenn ein System bereits vorhanden ist, die manuelle Arbeit aber bei der Verbindung mit anderen Systemen entsteht.",
      ),
      items: [
        t(
          "Conexión entre sistemas por API",
          "API connections between systems",
          "API-Verbindungen zwischen Systemen",
        ),
        t(
          "Cargas y sincronizaciones programadas",
          "Scheduled imports and synchronization",
          "Geplante Importe und Synchronisierung",
        ),
        t(
          "Notificaciones automáticas",
          "Automatic notifications",
          "Automatische Benachrichtigungen",
        ),
        t(
          "Procesos que se ejecutan solos",
          "Self-running processes",
          "Automatisch ablaufende Prozesse",
        ),
      ],
    },
  ];

  const PROCESS: ProcessStep[] = [
    {
      title: t(
        "Cuéntanos tu necesidad",
        "Tell us what you need",
        "Beschreiben Sie Ihren Bedarf",
      ),
      text: t(
        "Nos describes el proceso que más trabajo manual te genera hoy y quiénes participan en él.",
        "Describe the process that currently creates the most manual work and who is involved.",
        "Beschreiben Sie den Prozess, der derzeit die meiste manuelle Arbeit verursacht, und die beteiligten Personen.",
      ),
    },
    {
      title: t(
        "Evaluamos la solución",
        "We evaluate the solution",
        "Wir prüfen die Lösung",
      ),
      text: t(
        "Revisamos el flujo actual, identificamos qué conviene automatizar primero y definimos el alcance por etapas con una cotización personalizada.",
        "We review the current workflow, identify what to automate first, and define the scope in stages with a personalized quote.",
        "Wir analysieren den aktuellen Ablauf, bestimmen die ersten Automatisierungsschritte und definieren den Umfang in Etappen mit individuellem Angebot.",
      ),
    },
    {
      title: t(
        "Diseñamos y desarrollamos",
        "We design and develop",
        "Wir gestalten und entwickeln",
      ),
      text: t(
        "Trabajamos por entregas funcionales: ves avances reales y ajustamos con tu equipo antes de seguir.",
        "We work in functional releases: you see real progress, and we adjust with your team before moving on.",
        "Wir arbeiten in funktionalen Lieferetappen: Sie sehen echte Fortschritte und wir stimmen Anpassungen mit Ihrem Team ab.",
      ),
    },
    {
      title: t(
        "Publicamos y acompañamos",
        "We launch and support you",
        "Wir veröffentlichen und begleiten Sie",
      ),
      text: t(
        "Ponemos el sistema en producción, migramos la información necesaria, capacitamos al equipo y damos soporte posterior.",
        "We launch the system, migrate the necessary data, train your team and provide ongoing support.",
        "Wir nehmen das System in Betrieb, migrieren die nötigen Daten, schulen Ihr Team und bieten anschließende Unterstützung.",
      ),
    },
  ];

  const FAQ: FaqItem[] = [
    {
      q: t(
        "¿Tengo que cambiar toda mi forma de trabajar?",
        "Do I have to change my entire way of working?",
        "Muss ich meine gesamte Arbeitsweise ändern?",
      ),
      a: t(
        "No. El punto de partida es tu proceso actual: primero lo entendemos y luego decidimos qué conviene mantener, qué simplificar y qué automatizar. Cambiar todo de golpe es la forma más rápida de que un sistema no se use.",
        "No. We start from your current process: understand it, then decide what to retain, simplify or automate. Changing everything at once is the quickest way to create a system no one uses.",
        "Nein. Ausgangspunkt ist Ihr aktueller Ablauf: Wir verstehen ihn zuerst und entscheiden dann, was bleibt, vereinfacht oder automatisiert wird. Ein radikaler Wechsel führt schnell dazu, dass niemand das System nutzt.",
      ),
    },
    {
      q: t(
        "¿Se puede integrar con las herramientas que ya uso?",
        "Can it integrate with the tools I already use?",
        "Kann es mit meinen bestehenden Werkzeugen verbunden werden?",
      ),
      a: t(
        "En la mayoría de los casos sí, siempre que la herramienta ofrezca una API o alguna forma de exportar e importar datos. Lo verificamos durante la evaluación, antes de comprometer nada.",
        "In most cases, yes, as long as the tool offers an API or a way to import and export data. We verify it during assessment before committing to anything.",
        "Meistens ja, sofern das Werkzeug eine API oder Möglichkeiten zum Datenimport und -export bietet. Das prüfen wir, bevor wir Zusagen machen.",
      ),
    },
    {
      q: t(
        "¿Qué pasa con la información que tengo en Excel?",
        "What happens to the data I have in Excel?",
        "Was passiert mit meinen Excel-Daten?",
      ),
      a: t(
        "Se puede migrar. Revisamos la estructura de tus planillas, limpiamos lo que haga falta y cargamos los datos al sistema. También podemos dejar la importación desde Excel disponible para tu operación diaria.",
        "It can be migrated. We review your spreadsheet structure, clean up as needed, and load data into the system. We can also make Excel imports available for daily operations.",
        "Die Daten können migriert werden. Wir prüfen die Tabellenstruktur, bereinigen sie bei Bedarf und importieren sie ins System. Excel-Importe können auch für den täglichen Betrieb eingerichtet werden.",
      ),
    },
    {
      q: t(
        "¿Cuánto demora un desarrollo así?",
        "How long does development like this take?",
        "Wie lange dauert eine solche Entwicklung?",
      ),
      a: t(
        "Depende del alcance, y por eso trabajamos por etapas: se define una primera entrega útil y a partir de ahí se suman módulos. En la evaluación te damos el plan con entregables y plazos por escrito.",
        "It depends on scope, which is why we work in stages: we define a useful first release, then add modules. During assessment, we provide a written plan with deliverables and timelines.",
        "Das hängt vom Umfang ab. Deshalb arbeiten wir in Etappen: Zuerst eine nutzbare Lieferung, danach weitere Module. Bei der Prüfung erhalten Sie einen schriftlichen Plan mit Ergebnissen und Fristen.",
      ),
    },
    {
      q: t(
        "¿Necesito un sistema completo o puedo empezar más chico?",
        "Do I need a complete system or can I start smaller?",
        "Benötige ich ein komplettes System oder kann ich kleiner anfangen?",
      ),
      a: t(
        "Muchas veces conviene empezar por una automatización concreta o por centralizar un solo proceso. Si con eso resuelves el problema, no hace falta un sistema completo. Te lo decimos aunque signifique un proyecto más pequeño.",
        "Often it makes sense to start with a specific automation or centralizing a single process. If that solves the problem, you don't need a full system. We'll tell you even if it means a smaller project.",
        "Oft lohnt sich zunächst eine gezielte Automatisierung oder die Zentralisierung eines einzelnen Prozesses. Löst das Ihr Problem, brauchen Sie kein komplettes System. Das sagen wir auch, wenn das Projekt dadurch kleiner wird.",
      ),
    },
    {
      q: t(
        "¿Sirve la inteligencia artificial en mi caso?",
        "Is artificial intelligence useful in my case?",
        "Ist künstliche Intelligenz in meinem Fall sinnvoll?",
      ),
      a: t(
        "Solo si aporta valor real: clasificar información, redactar respuestas repetitivas, extraer datos de documentos o atender consultas frecuentes. Si tu problema se resuelve mejor con una automatización simple, te lo proponemos así.",
        "Only if it delivers real value: classifying information, drafting repetitive responses, extracting data from documents or handling common inquiries. If simple automation works better, we'll recommend that instead.",
        "Nur wenn sie echten Nutzen bringt: Informationen klassifizieren, wiederkehrende Antworten formulieren, Daten aus Dokumenten extrahieren oder häufige Anfragen bearbeiten. Ist eine einfache Automatisierung besser geeignet, empfehlen wir diese.",
      ),
    },
    {
      q: t(
        "¿Quién mantiene el sistema después?",
        "Who maintains the system afterwards?",
        "Wer wartet das System anschließend?",
      ),
      a: t(
        "Podemos hacernos cargo del mantenimiento y las mejoras, o dejar el proyecto documentado para que lo lleve tu equipo técnico. Se define contigo desde el inicio, junto con la propiedad del código.",
        "We can handle maintenance and improvements or deliver the documented project to your technical team. We define it with you from the start, along with code ownership.",
        "Wir können Wartung und Verbesserungen übernehmen oder das dokumentierte Projekt Ihrem technischen Team übergeben. Das vereinbaren wir zu Beginn gemeinsam mit den Rechten am Quellcode.",
      ),
    },
  ];

  const STRUCTURED_DATA = buildGraph([
    buildServiceGraph({
      name: t(
        "Desarrollo de software y sistemas a medida",
        "Custom software and systems development",
        "Entwicklung individueller Software und Systeme",
      ),
      description: t(
        "Desarrollo de sistemas web a medida, dashboards, integraciones con APIs y automatización de procesos para empresas que trabajan con Excel y tareas manuales repetitivas.",
        "Custom web systems, dashboards, API integrations and process automation for businesses working with Excel and repetitive manual tasks.",
        "Individuelle Websysteme, Dashboards, API-Integrationen und Prozessautomatisierung für Unternehmen mit Excel und wiederkehrenden manuellen Aufgaben.",
      ),
      path: campaign.path,
      offers: [
        t(
          "Sistema web a medida",
          "Custom web system",
          "Individuelles Websystem",
        ),
        t(
          "Dashboards e indicadores de gestión",
          "Dashboards and management metrics",
          "Dashboards und Managementkennzahlen",
        ),
        t(
          "Automatización de procesos",
          "Process automation",
          "Prozessautomatisierung",
        ),
        t(
          "Integración de sistemas por API",
          "System integration via API",
          "Systemintegration per API",
        ),
        t(
          "Aplicaciones web empresariales",
          "Business web applications",
          "Webanwendungen für Unternehmen",
        ),
      ],
    }),
    buildBreadcrumb(
      t(
        "Sistemas a medida y automatización",
        "Custom systems and automation",
        "Individuelle Systeme und Automatisierung",
      ),
      campaign.path,
    ),
    buildFaqPage(FAQ),
  ]);

  return (
    <CampaignLayout campaign={campaign}>
      <JsonLd data={STRUCTURED_DATA} />
      <CampaignHero
        eyebrow={t(
          "Para empresas y equipos con procesos manuales",
          "For businesses and teams with manual workflows",
          "Für Unternehmen und Teams mit manuellen Abläufen",
        )}
        title={
          <>
            {t(
              "Si tu proceso depende de muchos Excel y mensajes, es momento de",
              "If your process relies on countless spreadsheets and messages, it's time to",
              "Wenn Ihr Prozess von vielen Excel-Dateien und Nachrichten abhängt, wird es Zeit, ihn zu",
            )}{" "}
            <span className="cmp-highlight">
              {t("automatizarlo", "automate it", "automatisieren")}
            </span>
            .
          </>
        }
        subtitle={t(
          "Desarrollamos sistemas, paneles y aplicaciones a medida para reducir trabajo manual y mejorar el control de tu operación.",
          "We develop custom systems, dashboards and applications to reduce manual work and improve control of your operations.",
          "Wir entwickeln individuelle Systeme, Dashboards und Anwendungen, um manuelle Arbeit zu reduzieren und die Kontrolle über Ihre Abläufe zu verbessern.",
        )}
        note={t(
          "Solicita una evaluación · Revisamos tu proceso antes de proponer una solución.",
          "Request an assessment · We review your process before proposing a solution.",
          "Unverbindliche Einschätzung anfragen · Wir analysieren Ihren Prozess vor dem Lösungsvorschlag.",
        )}
        bullets={[
          t(
            "Partimos de tu proceso actual",
            "We start from your existing process",
            "Wir gehen von Ihrem bestehenden Prozess aus",
          ),
          t(
            "Entregas por etapas, con avances visibles",
            "Staged delivery with visible progress",
            "Lieferung in Etappen mit sichtbaren Fortschritten",
          ),
          t(
            "Integración con lo que ya usas",
            "Integration with your existing tools",
            "Integration in Ihre vorhandenen Werkzeuge",
          ),
        ]}
        secondary={{
          label: t(
            "Ver qué desarrollamos",
            "See what we develop",
            "Unsere Lösungen ansehen",
          ),
          href: "#que-desarrollamos",
        }}
        visual={<SystemMockup />}
      />

      <PainPoints
        title={t(
          "¿Te pasa esto en tu operación?",
          "Does this happen in your operations?",
          "Kommt Ihnen das aus Ihrem Betrieb bekannt vor?",
        )}
        subtitle={t(
          "Señales de que el proceso ya creció más de lo que las planillas pueden sostener.",
          "Signs that your process has outgrown spreadsheets.",
          "Anzeichen dafür, dass Ihre Prozesse über die Möglichkeiten von Tabellen hinausgewachsen sind.",
        )}
        items={PAINS}
        variant="signals"
        closing={t(
          "Cuando el proceso depende de la memoria de alguien y de archivos sueltos, el problema no es la falta de esfuerzo: es la falta de un sistema.",
          "When a process depends on one person's memory and scattered files, the problem isn't lack of effort: it's the lack of a system.",
          "Wenn ein Prozess vom Gedächtnis einer Person und verstreuten Dateien abhängt, fehlt es nicht an Einsatz, sondern an einem System.",
        )}
      />

      <section id="alcance" className="cmp-section cmp-band">
        <div className="cmp-container">
          <Reveal className="cmp-heading">
            <h2 className="cmp-h2">
              {t(
                "No siempre hace falta un sistema completo",
                "You don't always need a complete system",
                "Nicht immer ist ein komplettes System erforderlich",
              )}
            </h2>
            <p className="cmp-lead">
              {t(
                "Antes de proponer un desarrollo grande, evaluamos cuál de estos tres niveles resuelve tu problema. A veces el más chico es suficiente.",
                "Before proposing a large development, we assess which of these three levels solves your problem. Sometimes the smallest is enough.",
                "Vor einem großen Entwicklungsvorhaben prüfen wir, welche dieser drei Stufen Ihr Problem löst. Oft reicht die kleinste.",
              )}
            </p>
          </Reveal>

          <ol className="cmp-levels">
            <Reveal as="li" className="cmp-level">
              <span className="cmp-level-tag">
                {t("Nivel 1", "Level 1", "Stufe 1")}
              </span>
              <h3 className="cmp-h3">
                {t(
                  "Automatizar una tarea puntual",
                  "Automate a single task",
                  "Eine einzelne Aufgabe automatisieren",
                )}
              </h3>
              <p>
                {t(
                  "Un cálculo, un reporte, un aviso o una carga de datos que hoy alguien hace a mano todas las semanas.",
                  "A calculation, report, alert or data import someone currently handles manually every week.",
                  "Eine Berechnung, ein Bericht, ein Hinweis oder Datenimport, der derzeit jede Woche manuell erfolgt.",
                )}
              </p>
            </Reveal>
            <Reveal as="li" className="cmp-level" delay={80}>
              <span className="cmp-level-tag">
                {t("Nivel 2", "Level 2", "Stufe 2")}
              </span>
              <h3 className="cmp-h3">
                {t(
                  "Centralizar un proceso",
                  "Centralize a process",
                  "Einen Prozess zentralisieren",
                )}
              </h3>
              <p>
                {t(
                  "Un módulo web donde ese proceso vive completo: registro, estados, responsables e historial, con acceso para todo el equipo.",
                  "A web module housing the whole process: records, statuses, owners and history, accessible to the whole team.",
                  "Ein Webmodul für den gesamten Prozess: Einträge, Status, Verantwortliche und Verlauf, zugänglich für das ganze Team.",
                )}
              </p>
            </Reveal>
            <Reveal as="li" className="cmp-level" delay={160}>
              <span className="cmp-level-tag">
                {t("Nivel 3", "Level 3", "Stufe 3")}
              </span>
              <h3 className="cmp-h3">
                {t("Sistema a medida", "Custom system", "Individuelles System")}
              </h3>
              <p>
                {t(
                  "Varios módulos conectados, con roles, indicadores e integraciones, construidos por etapas sobre una base escalable.",
                  "Connected modules with roles, metrics and integrations, built in stages on a scalable foundation.",
                  "Verbundene Module mit Rollen, Kennzahlen und Integrationen, schrittweise auf einer skalierbaren Grundlage entwickelt.",
                )}
              </p>
            </Reveal>
          </ol>
        </div>
      </section>

      <BenefitsGrid
        eyebrow={t("La solución", "The solution", "Die Lösung")}
        title={t(
          "Qué obtienes con un sistema hecho para tu operación",
          "What you get from a system built for your operation",
          "Was Ihnen ein auf Ihren Betrieb zugeschnittenes System bietet",
        )}
        subtitle={t(
          "Menos trabajo manual, menos errores de transcripción y una sola fuente de información confiable.",
          "Less manual work, fewer transcription errors and one reliable source of information.",
          "Weniger manuelle Arbeit, weniger Übertragungsfehler und eine verlässliche Informationsquelle.",
        )}
        items={BENEFITS}
        columns={3}
      />

      <SolutionExamples
        title={t(
          "Qué podemos desarrollar",
          "What we can develop",
          "Was wir entwickeln können",
        )}
        subtitle={t(
          "Casos típicos por los que suelen empezar las empresas que nos escriben.",
          "Common starting points for businesses that contact us.",
          "Typische Ausgangspunkte für Unternehmen, die uns kontaktieren.",
        )}
        examples={EXAMPLES}
        variant="modules"
        footnote={t(
          "Si tu proceso no encaja en ninguno de estos, es justamente el tipo de caso que evaluamos: cuéntanoslo y lo revisamos.",
          "If your process doesn't fit any of these, that's exactly the kind of case we assess: tell us about it and we'll review it.",
          "Passt Ihr Prozess in keines dieser Beispiele, prüfen wir gerade solche Fälle: schildern Sie ihn uns, wir sehen ihn uns an.",
        )}
      />

      <ProcessSteps
        title={t("Cómo trabajamos", "How we work", "So arbeiten wir")}
        subtitle={t(
          "Un camino por etapas, para que cada avance sea utilizable y no una promesa a futuro.",
          "A staged approach, so progress is usable and not merely a future promise.",
          "Ein Vorgehen in Etappen, damit Fortschritte nutzbar sind und nicht nur Versprechen bleiben.",
        )}
        steps={PROCESS}
      />

      <section className="cmp-section cmp-note-section">
        <div className="cmp-container">
          <Reveal className="cmp-note-box">
            <span className="cmp-card-icon" aria-hidden="true">
              <Icon name="search" size={22} />
            </span>
            <div>
              <h2 className="cmp-h3">
                {t(
                  "Qué revisamos en la evaluación",
                  "What we review during assessment",
                  "Was wir bei der Prüfung betrachten",
                )}
              </h2>
              <p>
                {t(
                  "Cómo entra y sale la información hoy, cuántas personas intervienen, dónde se repite el trabajo manual, qué herramientas ya usas y qué decisiones dependen de esos datos. Con eso definimos qué automatizar primero y qué puede esperar.",
                  "How information currently enters and leaves the process, how many people are involved, where manual work repeats, what tools you use and which decisions depend on the data. That helps us decide what to automate first and what can wait.",
                  "Wie Informationen in den Prozess gelangen und ihn verlassen, wie viele Personen beteiligt sind, wo manuelle Arbeit wiederkehrt, welche Werkzeuge Sie nutzen und welche Entscheidungen von den Daten abhängen. Daraus leiten wir ab, was zuerst automatisiert wird und was warten kann.",
                )}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <RelatedServices />

      <CampaignFAQ
        title={t(
          "Preguntas frecuentes",
          "Frequently asked questions",
          "Häufige Fragen",
        )}
        subtitle={t(
          "Lo que nos consultan las empresas antes de iniciar un desarrollo a medida.",
          "What businesses ask before starting a custom software project.",
          "Was Unternehmen vor Beginn einer individuellen Softwareentwicklung fragen.",
        )}
        items={FAQ}
      />

      <CampaignCTA
        title={t(
          "Conversemos sobre tu proceso",
          "Let's talk about your process",
          "Lassen Sie uns über Ihren Prozess sprechen",
        )}
        text={t(
          "Descríbenos la tarea que más tiempo manual te consume. Te decimos si conviene automatizarla, centralizarla o desarrollar un sistema, y te enviamos una cotización personalizada.",
          "Describe the task that takes the most manual time. We'll tell you whether to automate it, centralize it or build a system, and send a personalized quote.",
          "Beschreiben Sie die Aufgabe mit dem größten manuellen Zeitaufwand. Wir empfehlen Automatisierung, Zentralisierung oder ein eigenes System und senden Ihnen ein individuelles Angebot.",
        )}
        hints={[
          t(
            "Qué proceso te genera más trabajo manual",
            "Which process generates the most manual work",
            "Welcher Prozess die meiste manuelle Arbeit verursacht",
          ),
          t(
            "Cuántas personas participan en él",
            "How many people are involved",
            "Wie viele Personen daran beteiligt sind",
          ),
          t(
            "Qué herramientas usan hoy (Excel, correo, chat, otros sistemas)",
            "Which tools you use now (Excel, email, chat, other systems)",
            "Welche Werkzeuge Sie aktuell nutzen (Excel, E-Mail, Chat, andere Systeme)",
          ),
        ]}
        note={t(
          "Sin compromiso. Primero evaluamos, después proponemos el alcance.",
          "No obligation. First we assess, then propose the scope.",
          "Unverbindlich. Wir prüfen zuerst und schlagen dann den Umfang vor.",
        )}
      />
    </CampaignLayout>
  );
};

export default SistemasAMedida;
